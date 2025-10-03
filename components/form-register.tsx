'use client'
import React, { useTransition } from 'react'
import { z } from "zod"
import { registerSchema } from '@/lib/zod'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { signIn } from '@/auth'
import { registerAction } from '@/actions/auth-actions'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const FormRegister = () => {

  const [error, setError] = useState<String | null>(null);
  const [isPending, startTransition] = useTransition()
  const router = useRouter();

    const form = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
          email: "",
          password: "",
          name: "",
        },
      })

     async function onSubmit(values: z.infer<typeof registerSchema>) {
      setError(null)
      startTransition(async()=> {
        const response = await registerAction(values)
       if(response.error){
        setError(response.error);
       }else{
        router.push("/dashboard")
       }
      })
      }
    
  return (
    <div className='max-w-52'>
        <span>Register</span>
        <div>
        <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="username" type='username' {...field} />
              </FormControl>
              <FormDescription>
                Type your name
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email" type='email' {...field} />
              </FormControl>
              <FormDescription>
                Type your name
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="password"
                        type='password'
                {...field} />
              </FormControl>
              <FormDescription>
                Type your password
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {
          error && <FormMessage>{error}</FormMessage>
        }
        
        <Button type="submit" disabled={isPending}>Submit</Button>
      </form>
    </Form>
        </div>
    </div>
  )
}

export default FormRegister