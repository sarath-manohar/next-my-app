"use client"

import { useState } from "react";


export default function Contact() {

    const[userForm,setUserForm]=useState({
        name:"",email:"",message:""
    })

  return (
    <>
     <div>
        <h1 className="text-center text-3xl">Contact</h1>
        <p className="mx-4 my-4">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus reiciendis possimus error alias quisquam aliquam vitae, libero nisi totam sed dignissimos voluptate delectus, autem hic adipisci explicabo veniam repudiandae omnis?
        Reprehenderit vel corporis voluptatibus ullam a iure rerum vitae quis quae nostrum. Quod recusandae mollitia amet enim numquam quasi aspernatur, alias doloremque sequi nesciunt sit deleniti atque saepe est! Voluptates!
        Doloribus nulla magnam perspiciatis molestias placeat, nostrum enim tenetur voluptate possimus rerum inventore delectus. Reiciendis excepturi sed autem totam adipisci, commodi qui porro minus explicabo! Pariatur odio saepe temporibus excepturi.</p>

        <div className="md:grid grid-cols-2 gap-10 items-center">          
        <div>
            <h1 className="text-3xl text-blue-600 text-center">Testimony Form</h1>
                  <form className="p-5 shadow w-full">
    <input type="text" className="p-2 mb-3 border border-gray-200 w-full" placeholder="userame" />
    <input type="text" className="p-2 mb-3 border border-gray-200 w-full" placeholder="email" />
    <textarea  className="p-2 mb-3 border-gray-200 w-full rounded border" placeholder="message"></textarea>
    <div className="grid">
        <button className="bg-green-500 p-2 text-white">Submit</button>
    </div>
        </form>
        </div>
         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3922.7227474178194!2d76.21078157481422!3d10.52248958961123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ef5cee5d845b%3A0xa1e3583f9391e59b!2sLuminar%20Technolab%20-%20Software%20Training%20Institute%20in%20Thrissur!5e0!3m2!1sen!2sin!4v1779767422054!5m2!1sen!2sin" width="600" height="450"  loading="lazy" ></iframe>
        </div>
       
    
     </div>
    </>
  );
}
