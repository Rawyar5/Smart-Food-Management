package foodwaste.controller;

import foodwaste.model.Food;
import foodwaste.repository.FoodRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/foods")
@CrossOrigin("*")
public class FoodController {

    @Autowired
    private FoodRepository foodRepository;


    // ====================================
    // ADD FOOD API
    // ====================================

    @PostMapping
    public Food addFood(@RequestBody Food food){

        return foodRepository.save(food);

    }


    // ====================================
    // GET ALL FOODS API
    // ====================================

    @GetMapping
    public List<Food> getFoods(){

        return foodRepository.findAll();

    }


    // ====================================
    // UPDATE FOOD API
    // ====================================

    @PutMapping("/{id}")
    public Food updateFood(

        @PathVariable Long id,

        @RequestBody Food updatedFood

    ){

        Food food =
        foodRepository.findById(id)
        .orElseThrow();


        // ====================================
        // UPDATE BASIC FIELDS
        // ====================================

        food.setFoodName(
            updatedFood.getFoodName()
        );

        food.setQuantity(
            updatedFood.getQuantity()
        );

        food.setExpiryTime(
            updatedFood.getExpiryTime()
        );

        food.setLocation(
            updatedFood.getLocation()
        );

        food.setDescription(
            updatedFood.getDescription()
        );

        food.setPrediction(
            updatedFood.getPrediction()
        );

        food.setImageUrl(
            updatedFood.getImageUrl()
        );


        // ====================================
        // REQUEST SYSTEM
        // ====================================

        food.setRequested(
            updatedFood.isRequested()
        );

        food.setRequestedBy(
            updatedFood.getRequestedBy()
        );


        // ====================================
        // COMPLETED DONATION
        // ====================================

        food.setCompleted(
            updatedFood.isCompleted()
        );


        // Save updated food
        return foodRepository.save(food);

    }

}