from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List
from controllers.twoSumController import TwoSumController

router = APIRouter()

class TwoSumRequest(BaseModel):
    target_sum: float
    numsArr: List[float]

class TwoSumResponse(BaseModel):
    success: bool
    message: str
    indices: List[int] = None
    values: List[float] = None
    target: float
    input: List[float]

@router.post("/twosum", response_model=TwoSumResponse)
async def solve_two_sum(request: TwoSumRequest):
    """
    Solve the two sum problem.
    
    Args:
        request: TwoSumRequest containing target_sum and numsArr
        
    Returns:
        TwoSumResponse with solution details
    """
    try:
        result = TwoSumController.solve_two_sum_with_values(
            nums=request.numsArr,
            target=request.target_sum
        )
        
        return TwoSumResponse(**result)
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )
