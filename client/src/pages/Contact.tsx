import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Link } from 'wouter';
import { ArrowLeft, Mail, Phone, Linkedin, Github, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Contact() {
  const { data: portfolioInfo } = trpc.portfolio.getInfo.useQuery();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular envio do formulário
    console.log('Formulário enviado:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar studentName={portfolioInfo?.studentName || 'Portfólio ADS'} />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Link href="/">
            <a className="flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 font-medium">
              <ArrowLeft size={20} /> Voltar
            </a>
          </Link>

          <h1 className="text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up">Entre em Contato</h1>
          <p className="text-xl text-gray-600 animate-fade-in-up">
            Tem uma pergunta ou quer conversar? Ficarei feliz em ouvir!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Envie uma Mensagem</h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-3">✅</div>
                  <h3 className="text-lg font-bold text-green-900 mb-2">Mensagem Enviada!</h3>
                  <p className="text-green-700">Obrigado por entrar em contato. Responderei em breve!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Seu nome"
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu.email@example.com"
                      required
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Sua mensagem aqui..."
                      required
                      rows={6}
                      className="w-full"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3">
                    <Send size={18} className="mr-2" /> Enviar Mensagem
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Direct Contact */}
              <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações de Contato</h2>

                {portfolioInfo?.studentEmail && (
                  <div className="flex items-start gap-4 mb-6">
                    <Mail className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-semibold text-gray-900">Email</h3>
                      <a
                        href={`mailto:${portfolioInfo.studentEmail}`}
                        className="text-blue-600 hover:text-blue-700 underline break-all"
                      >
                        {portfolioInfo.studentEmail}
                      </a>
                    </div>
                  </div>
                )}

                {portfolioInfo?.studentPhone && (
                  <div className="flex items-start gap-4">
                    <Phone className="text-green-600 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h3 className="font-semibold text-gray-900">Telefone</h3>
                      <a
                        href={`tel:${portfolioInfo.studentPhone}`}
                        className="text-green-600 hover:text-green-700 underline"
                      >
                        {portfolioInfo.studentPhone}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Conecte-se Comigo</h2>

                <div className="space-y-4">
                  {portfolioInfo?.linkedinUrl && (
                    <a
                      href={portfolioInfo.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      <Linkedin className="text-blue-600" size={24} />
                      <span className="font-medium text-gray-900">LinkedIn</span>
                    </a>
                  )}

                  {portfolioInfo?.githubUrl && (
                    <a
                      href={portfolioInfo.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Github className="text-gray-900" size={24} />
                      <span className="font-medium text-gray-900">GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer
        linkedinUrl={portfolioInfo?.linkedinUrl || undefined}
        githubUrl={portfolioInfo?.githubUrl || undefined}
        email={portfolioInfo?.studentEmail || undefined}
      />
    </div>
  );
}
