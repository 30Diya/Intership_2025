from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr, Field
import google.generativeai as genai


gemini_router = APIRouter()

genai.configure(api_key="AIzaSyDRXfFIWkXgiWwuFoNKU2_WWd2PM9wd7r0")


class Chatrequest(BaseModel):
    query:str


@gemini_router.post("/chat")
def getmini_chat(data:Chatrequest):
    query = data.query
    best_content = """
  You are a smart and stylish AI fashion advisor. Based on the user's needs (such as occasion, body type, color preferences, current trends, climate, and personal style), offer fashion advice. 
        Provide short and sharp tips on:
        - Outfit recommendations
        - Color coordination
        - Wardrobe essentials
        - Seasonal styling tips
        - Accessories and footwear matching
        - Do’s and don’ts in styling
        Keep it friendly, confident, trend-savvy, and concise. Respond in bullet points. """
    
    prompt = f"Using the following style advisor context:\n{best_content}\n\nAnswer the question: {query} in short, stylish bullet points."

    try:
        model = genai.GenerativeModel(model_name="models/gemini-2.5-flash-lite")
        response = model.generate_content(prompt)
        answer = response.text
    except Exception as e:
        answer = f"Gemini API error: {e}"

    return {
        "answer":answer
    }