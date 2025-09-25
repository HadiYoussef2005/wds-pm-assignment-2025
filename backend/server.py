from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.twoSumRoutes import router as two_sum_router

app = FastAPI(title="Two Sum API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(two_sum_router)

@app.get("/")
async def root():
    return {"message": "Two Sum API is running!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3000)
