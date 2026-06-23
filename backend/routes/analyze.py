from fastapi import APIRouter
from pydantic import BaseModel

from model.llm import ask

router = APIRouter()


class AnalyzeRequest(BaseModel):
    context: str
    question: str


@router.post("/")
def analyze(body: AnalyzeRequest):
    answer = ask(system=body.context, prompt=body.question)
    return {"answer": answer}
