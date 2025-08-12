"use server"

export async function sendFormData(prevState: unknown, formData: FormData) {
  formData.append("_wpcf7_unit_tag", "d936e57")

  try {
    const response = await fetch(
      "http://wp-contact-form-7-nextjs.local/wp-json/contact-form-7/v1/contact-forms/23/feedback",
      {
        method: "POST",
        body: formData,
      }
    )

    const data = await response.json()

    if (data.invalid_fields.length) {
      data.invalid_fields_obj = {}
      data.invalid_fields.forEach(
        (field: { field: string; message: string }) => {
          data.invalid_fields_obj[field.field] = field.message
        }
      )
      data.payload = formData
    }

    console.log(data)
    return data
  } catch (error) {
    console.error("Error submitting form:", error)
    return {
      message: "An unexpected error has occurred. Please try again later.",
      payload: formData,
    }
  }
}
