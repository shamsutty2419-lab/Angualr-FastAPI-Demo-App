from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Configure CORS
origins = [
    "http://localhost:4200",  # Angular default port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/data")
def read_data():
    return {"message": "Hello from FastAPI Backend shamil!"}

@app.get("/")
def read_home():
    return {"message": "This is home page"}
#API Application Programing Interface
# tp run this 
## cd .\backend
## uvicorn main:app --reload
# to list outapi http://127.0.0.1:8000/docs


# TO run frontend 
## cd .\frontend
## npm start
