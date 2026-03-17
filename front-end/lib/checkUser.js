/* eslint-disable no-undef */
import { auth, currentUser } from "@clerk/nextjs/server"
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN 
export const checkUser = async()=>{
    const user = await currentUser()
   
    if(!user){
        console.log('User Not Found')
        return null
    }   
    if(!STRAPI_API_TOKEN){
        console.error("❌ STRAPI_API_TOKEN is missing in .env.local");
        return null
    }
     // Check if user has Pro plan
    /*   const { has } = await auth();
  const subscriptionTier = has({ plan: "pro" }) ? "pro" : "free"; */
    //console.log(`Strapi user : ${user.id}`)
    const { has } = await auth()
    const subscriptionTier = has({plan:'pro'}) ? 'pro': 'free'//princing logic
    try{

        //check if user exists
        const existingUserResponse = await fetch(`${STRAPI_URL}api/users?clerkId=${user.id}`,{
            headers:{
                Authorization:`Bearer ${STRAPI_API_TOKEN}`
            },
            cache:'no-store'
        })
        if(!existingUserResponse.ok && existingUserResponse.status !==404){
            const errorText= await existingUserResponse.text()
            console.log(`Strapi error response:${errorText}`)
            return null
        }
      
        const existingUserData = await existingUserResponse.json()
        //console.log("clerkId", `${STRAPI_URL}api/users?clerkId=${user.id}`)
        //console.log("existingUserData", existingUserData)
       // console.log("existingUserResponse", existingUserResponse)
        if(existingUserData.length>0){
            const existingUser = existingUserData[0]
            if(existingUser.subscriptionTier != subscriptionTier){
                 await fetch(`${STRAPI_URL}api/users/${existingUser.id}`,{
                    method:'PUT',
                        headers:{
                            "Content-Type":"application/json",
                            Authorization:`Bearer ${STRAPI_API_TOKEN}`
                        },
                        body:JSON.stringify(subscriptionTier)
                    })
            }
            console.log('subscriptionTier update')
            return {...existingUser, subscriptionTier}
        }
        //create new user in strapi
            const rolesResponse = await fetch(`${STRAPI_URL}api/users-permissions/roles`,{
                    headers:{
                        Authorization:`Bearer ${STRAPI_API_TOKEN}`
                    }
                }) 
            const rolesData= await rolesResponse.json()
            if(!rolesData){
                console.error('No rolesData founddd')
                return null
            }
            const authenticatedRole = rolesData.roles?.find(role=>role.type =='authenticated')
             //console.log(`rolesResponse :${JSON.stringify(rolesResponse)}`)
             //console.log(`rolesData :${JSON.stringify(rolesData)}`)
            // console.log(`authenticatedRole :${JSON.stringify(authenticatedRole)}`)
            if(!authenticatedRole){
                console.error('No authenicated role found')
                return null
            }
 //console.log(`user : ${JSON.stringify(user)}`)
            const userData = {
                /* username:user.username || user.emailAddresses[0].emailAddress.split("@")[0],
                email:user.emailAddresses[0].emailAddress, */
                username:'hemandkk',
                email:'hemandkk@gmail.com',
                clerkId:user.id,
                role:authenticatedRole.id,
                password:`clerk_manged_${user.id}${Date.now()}`,
                confirmed:true,
                blocked:false,
                subscriptionTier,
                firstName:user.firstName|| '',
                lastName:user.lastName|| '',
                imageUrl:user.imageUrl|| ''

            }
            //console.log(JSON.stringify(userData)) 

            const newUserResponse = await fetch(`${STRAPI_URL}/api/users`,{
                method:'POST',
                    headers:{
                        "Content-Type":"application/json",
                        Authorization:`Bearer ${STRAPI_API_TOKEN}`
                    },
                    body:JSON.stringify(userData)
                })
                //console.log(`newUserResponse ${JSON.stringify(newUserResponse)}`)
                if(!newUserResponse.ok){
                    const erroText = newUserResponse.text()
                    console.log(`Strapi user create err resp ${erroText}`)
                    return null
                }
            const newUser = await newUserResponse.json()
            console.log(`user created ${newUser}`)
            return newUser
    } catch(err){
        console.error(`Error in check User ${err}`)
        return null
    }

}