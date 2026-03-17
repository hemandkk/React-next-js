'use server'
const MEAL_DB = 'https://www.themealdb.com/api/json/v1/1'

export async  function getRecipeOfTheDay(){

    try {
        const res = await fetch(`${MEAL_DB}/random.php`, {
            next:{revalidate :86400}, //cache for 24 hour
        })
        if(!res.ok){
            throw new Error('Failed to fetch recipe of the day')
        }
        const data = await res.json()
        return {
            recipe:data.meals[0], 
            success:true
        }
    } catch (error) {
         console.error('Failed to load recipe of the day', error)
         throw new Error(error.message || 'Failed to load recipe of the day', error)
    }
}

export async  function getCategories(){
    try {
        const res = await fetch(`${MEAL_DB}/list.php?c=list`, {
            next:{revalidate :604800}, //cache for 1 week 
        })
        if(!res.ok){
            throw new Error('Failed to fetch categories')
        }
        const data = await res.json()
        return {
            categories:data.meals || [], 
            success:true
        }
    } catch (error) {
         console.error('Failed to load categories', error)
         throw new Error(error.message || 'Failed to load categories', error)
    }

}

// Get all areas/cuisines
export async function getAreas() {
  try {
    const response = await fetch(`${MEAL_DB}/list.php?a=list`, {
      next: { revalidate: 604800 }, // Cache for 1 week
    });

    if (!response.ok) {
      throw new Error("Failed to fetch areas");
    }

    const data = await response.json();
    return {
      success: true,
      areas: data.meals || [],
    };
  } catch (error) {
    console.error("Error fetching areas:", error);
    throw new Error(error.message || "Failed to load areas");
  }
}

// Get meals by category
export async function getMealsByCategory(category) {
  try {
    const response = await fetch(`${MEAL_DB}/filter.php?c=${category}`, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error("Failed to fetch meals");
    }

    const data = await response.json();
    return {
      success: true,
      meals: data.meals || [],
      category,
    };
  } catch (error) {
    console.error("Error fetching meals by category:", error);
    throw new Error(error.message || "Failed to load meals");
  }
}

// Get meals by area
export async function getMealsByArea(area) {
  try {
    const response = await fetch(`${MEAL_DB}/filter.php?a=${area}`, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error("Failed to fetch meals");
    }

    const data = await response.json();
    return {
      success: true,
      meals: data.meals || [],
      area,
    };
  } catch (error) {
    console.error("Error fetching meals by area:", error);
    throw new Error(error.message || "Failed to load meals by area");
  }
}