// import { z  } from 'zod'

// import { zodResolver } from '@hookform/resolvers/zod'
import {useForm} from 'react-hook-form'

import {  useFieldArray } from "react-hook-form";
import type{ SubmitHandler} from 'react-hook-form'

import './App.css'


type FormData={
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  confirmPassword: string
} 

function App() {
  const schema: ZodType<FormData> = z.object({
    firstName: z.string().min(2).max(20),
    lastName: z.string().min(2).max(20),
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });


 
 const {register,
  handleSubmit,
formState:{errors},
}=useForm<FormData>({
  resolver: zodResolver(schema),
 })
 ;
 const submitData=(data:FormData)=>{
   console.log(data);
 }

  return (
    <div>
      <form onSubmit={handleSubmit(submitData)}>
        <label>First Name:</label>
        <input type="text" {...register("firstName")}/>
        {errors.firstName && <span>{errors.firstName.message}</span>}
        <label>Last Name:</label>
        <input type="text"{...register("lastName")}/>
        {errors.lastName && <span>{errors.lastName.message}</span>}
        <label>Email:</label>
        <input type="email"{...register("email")}/>
        {errors.email && <span>{errors.email.message}</span>}
        <label>password:</label>
        <input type="password"{...register("password")}/>
        {errors.password && <span>{errors.password.message}</span>}
        <label>Confirm password:</label>
        <input type="confirmPassword"{...register("confirmPassword")}/>
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
        <br/>
        <input type="submit"/>
       
      </form>
     
    </div>
  )
}

export default App



type LoginForm = {
  email: string,
  password: number
}
function App() {
  

const schema = z.object({
  email: z.string().email(),
  password: z.number().min(8),
})
const{
  register,
  handleSubmit,
  formState:{errors},
}=useForm<LoginForm>({
  resolver: zodResolver(schema),
})
const submitData=(data:LoginForm)=>{
  console.log(data);
}
return (
  <div>
    <form onSubmit={handleSubmit(submitData)}>
      <label>Email:</label>
      <input type="email"{...register("email")}/>
      {errors.email && <span>{errors.email.message}</span>}
      <label>password:</label>
      <input type="password"{...register("password")}/>
      {errors.password && <span>{errors.password.message}</span>}
      <br/>
      <input type="submit"/>
     
    </form>
   
  </div>
)
}


export default App

type UserData = {
  id: number,
  Name: string,
  age: number,

}
function App(){
   const schema = z.object({
    id: z.number(),
    Name: z.string().min(2,"Name is required"),
    age: z.number().min(18,"Age must be  atleast 18").optional(),
  })
  type UserData = z.infer<typeof schema>; 
  const {
    register,
    handleSubmit,
    formState:{errors},
  }=useForm<UserData>({
    resolver: zodResolver(schema),
  })
  const submitData=(data:UserData)=>{
    console.log(data);
  }
  return (
    <div>
      <form onSubmit={handleSubmit(submitData)}>
        <label>id:</label>
        <input type="text" {...register("id",{valueAsNumber: true})}/>
        {errors.id && <span>{errors.id.message}</span>}
        <label> Name:</label>
        <input type="text"{...register("Name")}/>
        {errors.Name && <span>{errors.Name.message}</span>}
        <label>Age:</label>
        <input type="age"{...register("age",{valueAsNumber: true})}/>
        {errors.age && <span>{errors.age.message}</span>}
       <input type="submit"/>
        </form>
</div>
  )

}
export default App



interface IFormValues {
  hobbies: { name: string }[]; // array of objects with "name" field
}

export default function FieldArrayForm() {
  // initialize the form
  const { register, control, handleSubmit } = useForm<IFormValues>({
    defaultValues: {
      hobbies: [{ name: "Reading" }], // default one hobby
    },
  });

  // useFieldArray hook
  const { fields, append, remove } = useFieldArray({
    control, // required to connect with useForm
    name: "hobbies", // name of the field array
  });

  // form submit handler
  const onSubmit: SubmitHandler<IFormValues> = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded space-y-4">
      <h2 className="text-xl font-bold">My Hobbies</h2>

      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center space-x-2">
          <input
            {...register(`hobbies.${index}.name` as const)}
            placeholder="Enter hobby"
            className="border p-2 rounded flex-1"
          />
          <button
            type="button"
            onClick={() => remove(index)}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() => append({ name: "" })}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Add Hobby
      </button>

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Submit
      </button>
    </form>
  );
}

