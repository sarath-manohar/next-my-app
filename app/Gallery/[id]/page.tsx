import { notFound } from "next/navigation"

async function fetchUser(id:Number){
  const response=await fetch(`https://dummyjson.com/users/${id}`)
  const result=await response.json()
  return result 
}


export default async function View({params}:{params:Promise<{id:Number}>}) {
  const{id}=await params
//   console.log(id);

const userDetails= await fetchUser(id)
console.log(userDetails);

  if(!userDetails.id){
    notFound()
  }

  return (
    <>
    <div className="flex justify-center items-center flex-col p-10">
        <div className="bg-green-200 shadow items-center justify-center flex flex-col p-5">
         <img src={userDetails.image} width={200} height={100} alt="" />
         <h1 className="text-2xl">Name:{userDetails.firstName} {userDetails.lastName} </h1>
         <h2 className="text-2xl">age: {userDetails.age} </h2>
         <h2 className="text-2xl">gender: {userDetails.gender} </h2>
         <h2 className="text-2xl">email: {userDetails.email} </h2>
         <h2 className="text-2xl">phone: {userDetails.phone} </h2>
         
        </div>
    </div>
    </>
  );
}
