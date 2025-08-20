from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from rl_agent import train_agent, predict_action
from data_fetcher import fetch_stock_data

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/train")
def train():
    reward = train_agent()
    return {"message": "Training complete", "reward": reward}

@app.get("/predict")
def predict():
    action = predict_action()
    return {"action": action}

@app.get("/stock-data")
def stock_data():
    data = fetch_stock_data()
    return {"data": data}
