import React from "react";
import { Button } from "@/components/ui/button";
import { Container, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SiteConsignado() {
  const brand = {
    name: "Lo-Ruama Carvalho",
    role: "Especialista em Crédito Consignado",
    phoneLink: "https://wa.me/5561999278017?text=Ol%C3%A1,+tenho+interesse+no+consignado+e+quero+simular+agora",
    instagramLink: "https://instagram.com/loruamacarvalho02",
    photoUrl: "/images/loruama.jpg"
  };

  return (
    <Container className="py-10">
      {/* Apresentação com foto */}
      <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
        <img src={brand.photoUrl} alt={brand.name} className="w-32 h-32 rounded-full object-cover shadow-md" />
        <div>
          <h1 className="text-3xl font-bold">{brand.name}</h1>
          <p className="text-gray-700">{brand.role}</p>
          <div className="mt-3 flex gap-3">
            <a href={brand.phoneLink} target="_blank" rel="noopener noreferrer">
              <Button>Falar no WhatsApp</Button>
            </a>
            <a href={brand.instagramLink} target="_blank" rel="noopener noreferrer">
              <Button>Instagram</Button>
            </a>
          </div>
        </div>
      </div>

      {/* Seção Documentos Necessários */}
      <section>
        <h2 className="text-2xl font-bold mb-4">📑 Documentos Necessários</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-xl shadow-sm">
            <CardHeader>
              <CardTitle>Para INSS (sem representante)</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-gray-700">
                <li>RG ou CNH</li>
                <li>CPF</li>
                <li>Comprovante de residência</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-xl shadow-sm">
            <CardHeader>
              <CardTitle>Para SIAPE</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-gray-700">
                <li>RG ou CNH</li>
                <li>Comprovante de residência</li>
                <li>Extrato de consignação com a data do dia da contratação</li>
                <li>Contracheque</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </Container>
  );
}
