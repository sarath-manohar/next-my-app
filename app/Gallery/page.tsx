import Link from "next/link";

export default async function Gallery() {

const response= await fetch('https://dummyjson.com/users')
// console.log(response);
const result = await response.json()
// console.log(result);
const allUsers=result.users
console.log(allUsers);





  return (
    <>
   <div className="px-10">
      <h1 className="text-2xl text-center text-blue-600 mb-6">Gallery</h1>
       <div className="grid grid-cols-4 mb-5">
     {
      allUsers?.map((user:any)=>(
        
        <div className="shadow rounded p-3">
         <Link href={`/Gallery/${user.id}`}>
          <img src={user.image} width={200} height={100} alt="" /></Link>
        </div>
     
      ))
     }
      </div>
   </div>
    </>
  );
}
