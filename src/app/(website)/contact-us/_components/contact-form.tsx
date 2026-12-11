"use client"
import { useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import {
  ContactFormSchema,
  type ContactFormData,
  submitContactForm,
} from "../data/contact"

interface ContactFormProps {
  initialData?: Partial<ContactFormData>
}

export default function ContactForm({ initialData = {} }: ContactFormProps) {
  const [isPending, startTransition] = useTransition()

  const form = useForm<ContactFormData>({
    defaultValues: {
      full_name: "",
      email: "",
      message: "",
      ...initialData,
    },
    resolver: zodResolver(ContactFormSchema),
  })

  async function onSubmit(values: ContactFormData) {
    startTransition(async () => {
      try {
        const result = await submitContactForm(values)

        if (result.success) {
          // Show success message
          toast.success(result.message)

          // Reset form
          form.reset()
        } else {
          // Handle validation errors
          if (result.errors) {
            // Set field-specific errors
            if (result.errors.full_name) {
              form.setError("full_name", {
                type: "server",
                message: result.errors.full_name[0],
              })
            }
            if (result.errors.email) {
              form.setError("email", {
                type: "server",
                message: result.errors.email[0],
              })
            }
            if (result.errors.message) {
              form.setError("message", {
                type: "server",
                message: result.errors.message[0],
              })
            }

            // Show general error message
            toast.error(result.message)
          } else {
            // Show general error message
            toast.error(result.message)
          }
        }
      } catch (error) {
        console.error("Form submission error:", error)
        toast.error("خطا در ارسال پیام. لطفاً دوباره تلاش کنید")
      }
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="full_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700 flex items-center gap-1">
                <span>نام و نام خانوادگی</span>
                <span className="text-gray-400">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="نام و نام خانوادگی خود را وارد کنید"
                  className="rounded-xl bg-white"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700 flex items-center gap-1">
                <span>ایمیل</span>
                <span className="text-gray-400">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  className="rounded-xl bg-white"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700 flex items-center gap-1">
                <span>متن پیام</span>
                <span className="text-gray-400">*</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="متن پیام خود را وارد کنید"
                  className="min-h-[160px] resize-none rounded-xl bg-white"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600"
          disabled={isPending}
        >
          {isPending ? "در حال ارسال..." : "ارسال پیام"}
        </Button>
      </form>
    </Form>
  )
}
