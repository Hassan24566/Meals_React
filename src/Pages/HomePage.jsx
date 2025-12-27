import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import Footer from '../Components/Footer';



export default function HomePage() {
        const [Meals, setMeals] = useState([])
        const [MealsInfo, setMealsInfo] = useState([])
        const [selectedCategory, setSelectedCategory] = useState("All");


        async function getstrCategory(){
                const response =await axios.get('https://www.themealdb.com/api/json/v1/1/categories.php');
                const sortedCategories = response.data.categories.sort((a, b) =>
                a.strCategory.localeCompare(b.strCategory));
                setMeals(sortedCategories);
        }
        async function getMealInfo() {
                const response = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s=')
                setMealsInfo(response.data.meals);
                
        }
        async function getMealsByCategory(category){
                if(category==='All'){
                        const response = await axios.get('https://www.themealdb.com/api/json/v1/1/search.php?s=');
                        setMealsInfo(response.data.meals);
                }
                else {
                        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
                        setMealsInfo(response.data.meals);
        }
}
        useEffect(()=>{
                getstrCategory()
                getMealInfo()
                getMealsByCategory('All')
        },[])



return <main className='backgoundHome w-screen  ml-64 '>
        <div>
                <p className='Pacifico text-[36px] pt-11 ps-8 font-extrabold bg-linear-to-r from-[#F29625] via-[#c44039] to-[#9c0c05]  bg-clip-text text-transparent'>Learn, Cook, Eat Your Food</p>
                <div>
                        <select value={selectedCategory} onChange={(e) => {setSelectedCategory(e.target.value);getMealsByCategory(e.target.value);}}
                        className="sm:hidden bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5">
                                <option value="All">All</option>
                                {Meals.map(category => (
                                <option key={category.idCategory} value={category.strCategory}>
                                        {category.strCategory}
                                </option>
                                ))}
                        </select> 
                        <ul className='px-10 pt-4 text-[18px] hidden sm:block'>
                        <li className="bg-transparent inline-block px-5 py-2 rounded-4xl border border-gray-400 text-gray-700
                                hover:shadow-md shadow-gray-300 hover:scale-102 hover:bg-white duration-200 me-5 mb-5 cursor-pointer"
                        onClick={()=>{ getMealsByCategory('All'); setSelectedCategory("All");}}>
                        All
                        </li>
                        {Meals.map(category => 
                        <li key={category.idCategory}
                        onClick={()=>{getMealsByCategory(category.strCategory); setSelectedCategory(category.strCategory)}}
                                className='bg-transparent inline-block px-5 py-2 rounded-4xl border border-gray-400 text-gray-700
                                hover:shadow-md shadow-gray-300 hover:scale-102 hover:bg-white duration-200 me-5 mb-5  '>
                                <NavLink className='cursor-pointer'>{category.strCategory}</NavLink>
                        </li>)}
                </ul>
                </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ms-8 mt-18 pe-8'>
                {MealsInfo.map(info=> <div key={info.idMeal} className=' bg-white pt-8 pb-8  rounded-4xl relative group  hover:scale-108 transition-all duration-800 mb-10'>
                        <div className='absolute -top-8 left-1/2 -translate-x-1/2 w-35 '>
                                <img src={info.strMealThumb} className='w-full rounded-full group-hover:rotate-360 duration-800 shadow-2xl shadow-gray-400 '/>
                        </div>
                        <div className='text-center pt-16'>
                                <p className='font-bold text-2xl pt-6'>{info.strMeal}</p>
                                <div className="flex justify-center items-center pt-2 pb-4">
                                        <svg className='text-[#07976A]' stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM4 12c0-.899.156-1.762.431-2.569L6 11l2 2v2l2 2 1 1v1.931C7.061 19.436 4 16.072 4 12zm14.33 4.873C17.677 16.347 16.687 16 16 16v-1a2 2 0 0 0-2-2h-4v-3a2 2 0 0 0 2-2V7h1a2 2 0 0 0 2-2v-.411C17.928 5.778 20 8.65 20 12a7.947 7.947 0 0 1-1.67 4.873z"></path></svg>
                                        <p className='text-[#07976A] font-bold cursive '>{info.strArea}</p>
                                </div>
                        </div>
                        <div className='text-center '>
                                <button className=' w-40 bg-[#21BA75] p-2 rounded-full text-white font-bold hover:scale-105 transition-all duration-300 hover:bg-[#059669] cursor-pointer'><Link  to={`/meal/${info.idMeal}`}> View Recipe</Link></button>
                        </div>
                </div>)}
        </div>
                
        <Footer/>
</main>
}
