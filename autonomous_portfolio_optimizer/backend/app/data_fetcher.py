import yfinance as yf

def fetch_stock_data(ticker="AAPL", period="5d", interval="1d"):
    data = yf.download(ticker, period=period, interval=interval)
    return data.reset_index().to_dict(orient="records")
