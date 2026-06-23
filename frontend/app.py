import streamlit as st
import httpx
import plotly.graph_objects as go
import numpy as np

API = "http://localhost:8000"

st.set_page_config(page_title="HackXplore", page_icon="⛰️", layout="wide")
st.title("HackXplore 2026")

tab_image, tab_ts, tab_llm = st.tabs(["Image Analysis", "Time Series", "AI Analyze"])

# ── Image analysis ─────────────────────────────────────────────────────────────
with tab_image:
    st.subheader("Upload an image for anomaly detection")
    file = st.file_uploader("Choose image", type=["png", "jpg", "jpeg"])
    if file:
        col1, col2 = st.columns(2)
        with col1:
            st.image(file, use_container_width=True)
        with col2:
            with st.spinner("Analyzing..."):
                r = httpx.post(f"{API}/predict/image", files={"file": (file.name, file.getvalue(), file.type)})
            if r.status_code == 200:
                data = r.json()
                st.metric("Anomaly score", f"{data['anomaly_score']:.4f}")
                st.metric("Edge density", f"{data['edge_density']:.4f}")
                st.metric("Brightness", f"{data['brightness']:.1f}")
                if data["anomaly_detected"]:
                    st.error("Anomaly detected")
                else:
                    st.success("No anomaly detected")
            else:
                st.error(f"Error: {r.text}")

# ── Time series ────────────────────────────────────────────────────────────────
with tab_ts:
    st.subheader("Paste or generate time series data")
    col1, col2 = st.columns([2, 1])
    with col2:
        n = st.slider("Points (demo)", 50, 500, 200)
        if st.button("Generate demo data"):
            rng = np.random.default_rng(42)
            noise = rng.normal(0, 1, n)
            spike_idx = rng.integers(0, n, 5)
            noise[spike_idx] += rng.uniform(5, 10, 5)
            st.session_state["ts_values"] = noise.tolist()

    values = st.session_state.get("ts_values", [])
    if values:
        with st.spinner("Detecting anomalies..."):
            r = httpx.post(f"{API}/predict/timeseries", json={"values": values}, timeout=30)
        if r.status_code == 200:
            data = r.json()
            anomaly_idx = set(data["anomaly_indices"])
            x = list(range(len(values)))
            fig = go.Figure()
            fig.add_trace(go.Scatter(x=x, y=values, mode="lines", name="Signal", line=dict(color="#5DCAA5")))
            fig.add_trace(go.Scatter(
                x=[i for i in x if i in anomaly_idx],
                y=[values[i] for i in x if i in anomaly_idx],
                mode="markers", name="Anomaly",
                marker=dict(color="#D85A30", size=8, symbol="x"),
            ))
            fig.update_layout(height=350, margin=dict(l=0, r=0, t=20, b=0))
            with col1:
                st.plotly_chart(fig, use_container_width=True)
            c1, c2, c3 = st.columns(3)
            c1.metric("Total points", data["total_points"])
            c2.metric("Anomalies found", data["anomaly_count"])
            c3.metric("Anomaly rate", f"{data['anomaly_rate']*100:.1f}%")

# ── LLM analysis ───────────────────────────────────────────────────────────────
with tab_llm:
    st.subheader("Ask the AI about your data or challenge")
    context = st.text_area("Context (optional)", placeholder="Describe your data or challenge here...", height=100)
    question = st.text_input("Question", placeholder="What patterns should I look for in this sensor data?")
    if st.button("Ask AI") and question:
        with st.spinner("Thinking..."):
            r = httpx.post(f"{API}/analyze/", json={"context": context, "question": question}, timeout=60)
        if r.status_code == 200:
            st.markdown(r.json()["answer"])
        else:
            st.error(f"Error: {r.text}")
