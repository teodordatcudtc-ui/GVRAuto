'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import Card from '@/components/ui/Card'
import PhoneIcon from '@/components/icons/PhoneIcon'
import type { Metadata } from 'next'

// Metadata se va exporta dintr-un fișier separat sau din layout

const formSchema = z.object({
  nume: z.string().min(2, 'Numele trebuie să aibă minim 2 caractere'),
  telefon: z
    .string()
    .min(10, 'Numărul de telefon este obligatoriu')
    .regex(/^[0-9+\s-]+$/, 'Numărul de telefon nu este valid'),
  email: z.string().email('Adresa de email nu este validă').optional().or(z.literal('')),
  tipVehicul: z.enum(['camion', 'autoturism'], {
    required_error: 'Te rugăm să selectezi tipul de vehicul',
  }),
  marca: z.string().min(2, 'Marca vehiculului este obligatorie'),
  model: z.string().min(2, 'Modelul vehiculului este obligatoriu'),
  descriere: z
    .string()
    .min(10, 'Descrierea problemei trebuie să aibă minim 10 caractere')
    .max(500, 'Descrierea nu poate depăși 500 de caractere'),
  dataPreferata: z.string().min(1, 'Te rugăm să selectezi o dată preferată'),
  oraPreferata: z.string().optional(),
  foto: z.any().optional(),
  // Honeypot field
  website: z.string().max(0, 'Spam detectat'),
})

type FormData = z.infer<typeof formSchema>

export default function ProgramarePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const formData = new FormData()
      formData.append('nume', data.nume)
      formData.append('telefon', data.telefon)
      formData.append('email', data.email || '')
      formData.append('tipVehicul', data.tipVehicul)
      formData.append('marca', data.marca)
      formData.append('model', data.model)
      formData.append('descriere', data.descriere)
      formData.append('dataPreferata', data.dataPreferata)
      formData.append('oraPreferata', data.oraPreferata || '')
      if (data.foto && data.foto.length > 0) {
        formData.append('foto', data.foto[0])
      }

      // Verificare honeypot
      if (data.website) {
        throw new Error('Spam detectat')
      }

      // Folosim Formspree sau API endpoint
      const endpoint =
        process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ||
        process.env.NEXT_PUBLIC_API_ENDPOINT ||
        'https://formspree.io/f/YOUR_FORM_ID'

      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error('Eroare la trimiterea formularului')
      }

      setSubmitSuccess(true)
      reset()
    } catch (error) {
      setSubmitError('A apărut o eroare. Te rugăm să încerci din nou sau să ne suni direct.')
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-neutral-light flex items-center justify-center py-20">
        <Card className="max-w-2xl mx-4 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <h2 className="font-heading font-bold text-3xl mb-4">Programare trimisă cu succes!</h2>
          <p className="text-neutral-dark mb-6">
            Îți mulțumim pentru programare! Vom contacta în cel mai scurt timp pentru a confirma
            programarea.
          </p>
          <div className="space-y-4">
            <p className="text-neutral-dark">
              Dacă ai nevoie de o confirmare urgentă, te rugăm să ne suni:
            </p>
            <a
              href="tel:+40745998660"
              className="cta-pulse inline-flex items-center space-x-2 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Sună acum: 0745998660"
            >
              <PhoneIcon className="w-5 h-5" />
              <span>0745998660</span>
            </a>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-light">
      <section className="bg-gradient-to-br from-neutral-dark to-primary-dark text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">
            Programează o Consultație
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Completează formularul de mai jos pentru a programa o consultație sau service. Te vom
            contacta în cel mai scurt timp pentru a confirma programarea.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Honeypot field - ascuns pentru utilizatori */}
                <input
                  type="text"
                  {...register('website')}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Nume */}
                <div>
                  <label htmlFor="nume" className="block text-sm font-semibold mb-2">
                    Nume complet <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="nume"
                    {...register('nume')}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.nume ? 'border-red-500' : 'border-neutral-light'
                    }`}
                    aria-invalid={errors.nume ? 'true' : 'false'}
                    aria-describedby={errors.nume ? 'nume-error' : undefined}
                  />
                  {errors.nume && (
                    <p id="nume-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.nume.message}
                    </p>
                  )}
                </div>

                {/* Telefon */}
                <div>
                  <label htmlFor="telefon" className="block text-sm font-semibold mb-2">
                    Telefon <span className="text-primary">*</span>
                  </label>
                  <input
                    type="tel"
                    id="telefon"
                    {...register('telefon')}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.telefon ? 'border-red-500' : 'border-neutral-light'
                    }`}
                    aria-invalid={errors.telefon ? 'true' : 'false'}
                    aria-describedby={errors.telefon ? 'telefon-error' : undefined}
                  />
                  {errors.telefon && (
                    <p id="telefon-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.telefon.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email (opțional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email')}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.email ? 'border-red-500' : 'border-neutral-light'
                    }`}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Tip vehicul */}
                <div>
                  <label htmlFor="tipVehicul" className="block text-sm font-semibold mb-2">
                    Tip vehicul <span className="text-primary">*</span>
                  </label>
                  <select
                    id="tipVehicul"
                    {...register('tipVehicul')}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.tipVehicul ? 'border-red-500' : 'border-neutral-light'
                    }`}
                    aria-invalid={errors.tipVehicul ? 'true' : 'false'}
                    aria-describedby={errors.tipVehicul ? 'tipVehicul-error' : undefined}
                  >
                    <option value="">Selectează tip vehicul</option>
                    <option value="camion">Camion</option>
                    <option value="autoturism">Autoturism</option>
                  </select>
                  {errors.tipVehicul && (
                    <p id="tipVehicul-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.tipVehicul.message}
                    </p>
                  )}
                </div>

                {/* Marca și Model */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="marca" className="block text-sm font-semibold mb-2">
                      Marcă vehicul <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      id="marca"
                      {...register('marca')}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.marca ? 'border-red-500' : 'border-neutral-light'
                      }`}
                      placeholder="ex: DAF, Mercedes, Volvo"
                      aria-invalid={errors.marca ? 'true' : 'false'}
                      aria-describedby={errors.marca ? 'marca-error' : undefined}
                    />
                    {errors.marca && (
                      <p id="marca-error" className="text-red-500 text-sm mt-1" role="alert">
                        {errors.marca.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="model" className="block text-sm font-semibold mb-2">
                      Model vehicul <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      id="model"
                      {...register('model')}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.model ? 'border-red-500' : 'border-neutral-light'
                      }`}
                      placeholder="ex: FH, Actros, XF"
                      aria-invalid={errors.model ? 'true' : 'false'}
                      aria-describedby={errors.model ? 'model-error' : undefined}
                    />
                    {errors.model && (
                      <p id="model-error" className="text-red-500 text-sm mt-1" role="alert">
                        {errors.model.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Descriere problemă */}
                <div>
                  <label htmlFor="descriere" className="block text-sm font-semibold mb-2">
                    Descriere problemă <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="descriere"
                    {...register('descriere')}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
                      errors.descriere ? 'border-red-500' : 'border-neutral-light'
                    }`}
                    placeholder="Descrie problema întâmpinată..."
                    aria-invalid={errors.descriere ? 'true' : 'false'}
                    aria-describedby={errors.descriere ? 'descriere-error' : undefined}
                  />
                  {errors.descriere && (
                    <p id="descriere-error" className="text-red-500 text-sm mt-1" role="alert">
                      {errors.descriere.message}
                    </p>
                  )}
                </div>

                {/* Data și ora preferată */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="dataPreferata" className="block text-sm font-semibold mb-2">
                      Dată preferată <span className="text-primary">*</span>
                    </label>
                    <input
                      type="date"
                      id="dataPreferata"
                      {...register('dataPreferata')}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full px-4 py-3 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-primary ${
                        errors.dataPreferata ? 'border-red-500' : 'border-neutral-light'
                      }`}
                      aria-invalid={errors.dataPreferata ? 'true' : 'false'}
                      aria-describedby={errors.dataPreferata ? 'dataPreferata-error' : undefined}
                    />
                    {errors.dataPreferata && (
                      <p
                        id="dataPreferata-error"
                        className="text-red-500 text-sm mt-1"
                        role="alert"
                      >
                        {errors.dataPreferata.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="oraPreferata" className="block text-sm font-semibold mb-2">
                      Ora preferată (opțional)
                    </label>
                    <input
                      type="time"
                      id="oraPreferata"
                      {...register('oraPreferata')}
                      className="w-full px-4 py-3 rounded-lg border-2 border-neutral-light focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Upload foto */}
                <div>
                  <label htmlFor="foto" className="block text-sm font-semibold mb-2">
                    Upload foto (opțional)
                  </label>
                  <input
                    type="file"
                    id="foto"
                    {...register('foto')}
                    accept="image/*"
                    className="w-full px-4 py-3 rounded-lg border-2 border-neutral-light focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <p className="text-sm text-metallic mt-1">
                    Poți încărca fotografii cu problema pentru a ne ajuta în diagnostic
                  </p>
                </div>

                {/* Error message */}
                {submitError && (
                  <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4" role="alert">
                    <p className="text-red-700">{submitError}</p>
                  </div>
                )}

                {/* Submit button */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cta-pulse bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    {isSubmitting ? 'Se trimite...' : 'Trimite programare'}
                  </button>
                  <a
                    href="tel:+40745998660"
                    className="bg-neutral-dark text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    aria-label="Sună acum: 0745998660"
                  >
                    <PhoneIcon className="w-5 h-5" />
                    <span>Sună acum</span>
                  </a>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

