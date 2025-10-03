'use client'
import React, { useTransition } from 'react'
import { z } from "zod"
import {loginSchema} from '@/lib/zod'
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
import { loginAction } from '@/actions/auth-actions'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const FormLogin = ({
  isVerified,
}:{
  isVerified: boolean;
}) => {

  const [error, setError] = useState<String | null>(null);
  const [isPending, startTransition] = useTransition()
  const router = useRouter();

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
          email: "",
          password: "",
        },
      })

     async function onSubmit(values: z.infer<typeof loginSchema>) {
      setError(null)
      startTransition(async()=> {
        const response = await loginAction(values)
       if(response.error){
        setError(response.error);
       }else{
        router.push("/dashboard")
       }
      })
      }
    
  return (
    <div className='max-w-52'>
        <span>Login</span>
        {
          isVerified && (
            <p className='text-center text-green-500 mb-5 text-sm'>Email Verified</p>
          )
        }
        <div>
        <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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

export default FormLogin