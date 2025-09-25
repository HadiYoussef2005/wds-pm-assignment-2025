from typing import List, Optional, Tuple

class TwoSumController:
    
    @staticmethod
    def solve_two_sum(nums: List[float], target: float) -> Optional[Tuple[int, int]]:
        """
        Solve the two sum problem using hash map approach.
        
        Args:
            nums: List of numbers
            target: Target sum
            
        Returns:
            Tuple of indices if solution exists, None otherwise
        """
        num_map = {}
        
        for i, num in enumerate(nums):
            complement = target - num
            
            if complement in num_map:
                return (num_map[complement], i)
            
            num_map[num] = i
        
        return None
    
    @staticmethod
    def solve_two_sum_with_values(nums: List[float], target: float) -> dict:
        """
        Solve the two sum problem and return detailed response.
        
        Args:
            nums: List of numbers
            target: Target sum
            
        Returns:
            Dictionary with solution details
        """
        if len(nums) < 2:
            return {
                "success": False,
                "message": "Need at least 2 numbers to find a pair",
                "indices": None,
                "values": None,
                "target": target,
                "input": nums
            }
        
        result = TwoSumController.solve_two_sum(nums, target)
        
        if result is None:
            return {
                "success": False,
                "message": "No two numbers sum to the target",
                "indices": None,
                "values": None,
                "target": target,
                "input": nums
            }
        
        index1, index2 = result
        value1, value2 = nums[index1], nums[index2]
        
        return {
            "success": True,
            "message": f"Found pair: {value1} + {value2} = {target}",
            "indices": [index1, index2],
            "values": [value1, value2],
            "target": target,
            "input": nums
        }
