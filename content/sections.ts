import { BUSINESS, type Locale } from "../lib/business";
export type SectionLanguage = Locale;

type Item = readonly [title: string, description: string];
type QuestionGroup = { title: string; questions: readonly Item[] };

type SectionContent = {
  about: { label: string; title: string; body: string; detail: string; photoAlt: string };
  benefitsTitle: string;
  benefits: readonly Item[];
  demo: {
    label: string; title: string; intro: string; steps: readonly Item[];
    play: string; pause: string; display: readonly Item[]; message: string;
    scope: string; contact: string;
  };
  purchase: {
    label: string; title: string; intro: string; steps: readonly Item[];
    payment: string; methods: readonly string[]; conditions: string;
    warranty: string; coverage: string;
  };
  faq: { title: string; intro: string; contact: string; groupsLabel: string; groups: readonly QuestionGroup[] };
  reviews: { title: string; previous: string; next: string; image: string };
};

export const sectionContent: Record<SectionLanguage, SectionContent> = {
  pt: {
    about: {
      label: "Sobre a Império Digital",
      photoAlt: "Cena ilustrativa de dois profissionais conversando em um estúdio digital.",
      title: "Uma base sólida para a sua operação digital.",
      body: "Fornecemos estruturas empresariais Business Manager para empresas que trabalham com publicidade e comunicação digital.",
      detail: "Há um ano no mercado, atendemos agências, gestores de tráfego e empresas no Brasil e no exterior. Nossa equipe acompanha a escolha da estrutura e esclarece as condições de cada aquisição.",
    },
    benefitsTitle: "O que acompanha sua estrutura",
    benefits: [
      ["BMs verificadas", "Estruturas empresariais verificadas para operações digitais."],
      ["Suporte 24 horas", "Atendimento comercial e suporte ao cliente."],
      [`${BUSINESS.clients} clientes atendidos`, "Experiência de um ano no mercado digital."],
      ["Escalabilidade", "Diferentes capacidades para diferentes necessidades empresariais."],
      ["Garantia comercial", "Cobertura em casos de restrição, conforme condições contratadas."],
      ["Flexibilidade", "Pagamentos via Pix, cartão e criptomoedas."],
    ],
    demo: {
      label: "Demonstração ilustrativa", title: "Da estrutura à conversa.",
      intro: "Explore como uma empresa pode usar sua estrutura para se comunicar com clientes pelo WhatsApp.",
      steps: [
        ["Business Manager", "A empresa reúne seus ativos e administra as permissões de acesso."],
        ["API oficial", "A empresa configura sua integração à API oficial do WhatsApp Business, conforme sua elegibilidade."],
        ["WhatsApp", "A operação envia uma comunicação autorizada, seguindo as políticas da plataforma."],
        ["Cliente", "O cliente que consentiu recebe a mensagem na conversa com a empresa."],
      ],
      play: "Reproduzir demonstração", pause: "Pausar demonstração",
      display: [
        ["Business Manager", "Estrutura empresarial"],
        ["API oficial", "Conexão da empresa"],
        ["WhatsApp Business", "Mensagem autorizada"],
        ["Conversa com a empresa", "Mensagem recebida"],
      ],
      message: "Olá! A atualização que você solicitou está disponível.",
      scope: "A Império Digital fornece a estrutura empresarial. A configuração da API, a gestão de campanhas e o envio de mensagens cabem à operação do cliente. A Meta define elegibilidade, aprovação e limites.",
      contact: "Falar com a equipe",
    },
    purchase: {
      label: "Aquisição", title: "Da escolha à entrega.", intro: "Você combina cada etapa diretamente com a nossa equipe pelo WhatsApp.",
      steps: [
        ["Escolha a categoria", "Identifique a BM que corresponde ao perfil da sua operação."],
        ["Consulte a disponibilidade", "Fale com o atendimento comercial pelo WhatsApp."],
        ["Confirme as condições", "Alinhe preço, elegibilidade, prazo e procedimento autorizado de fornecimento."],
        ["Efetue o pagamento", "Escolha uma das formas de pagamento combinadas com a equipe."],
        ["Receba sua estrutura", "A entrega segue a disponibilidade do produto e as condições contratadas."],
      ],
      payment: "Formas de pagamento", methods: ["Pix", "Cartão de crédito", "Criptomoedas"],
      conditions: "As condições de pagamento são confirmadas no atendimento comercial.",
      warranty: "Garantia comercial de 48 horas",
      coverage: "A cobertura se aplica a situações de queda ou restrição da BM, conforme o acordo entre você e a Império Digital. Confirme as condições e o procedimento antes da aquisição.",
    },
    faq: {
      title: "Perguntas frequentes", intro: "Encontre os detalhes sobre as estruturas, a aquisição e o atendimento.", contact: "Falar com a equipe", groupsLabel: "Assuntos das perguntas",
      groups: [
        { title: "Estruturas", questions: [
          ["O que é uma Business Manager?", "É uma estrutura empresarial usada para organizar ativos digitais e administrar permissões de acesso na Meta."],
          ["Quais categorias estão disponíveis?", "Trabalhamos com BM 250, 2K, 10K, 100K e Ilimitada. A equipe confirma a disponibilidade de cada categoria no momento da consulta."],
          ["O que significa a verificação empresarial?", "A verificação se refere à documentação da empresa associada à estrutura. A Meta avalia separadamente o acesso a recursos, a elegibilidade e eventuais restrições."],
          ["Como funciona a capacidade de mensageria?", "Os números identificam categorias comerciais. A capacidade efetiva, a métrica, a janela de contabilização e a elegibilidade dependem das condições da plataforma e devem ser confirmadas antes da aquisição. A categoria Ilimitada também segue esses controles."],
        ] },
        { title: "Aquisição", questions: [
          ["Como funciona a aquisição?", "Escolha a BM, consulte a equipe pelo WhatsApp e confirme disponibilidade, elegibilidade, preço e forma de fornecimento. Após o pagamento, a entrega segue o procedimento autorizado acordado."],
          ["Qual é o prazo de entrega?", "O prazo depende da disponibilidade do produto e é informado pela equipe antes da aquisição."],
          ["Quais formas de pagamento são aceitas?", "Aceitamos Pix, cartão de crédito e criptomoedas. As condições são combinadas diretamente no atendimento."],
          ["Como funciona a garantia de 48 horas?", "A garantia comercial da Império Digital cobre situações de queda ou restrição da BM, conforme as condições acordadas. A equipe explica a cobertura e o procedimento antes da aquisição."],
        ] },
        { title: "Atendimento", questions: [
          ["A Império Digital realiza disparos?", "Não. Fornecemos a estrutura empresarial. O envio de comunicações é de responsabilidade da empresa que opera a BM e exige o consentimento dos destinatários e o cumprimento das políticas da plataforma."],
          ["A empresa configura a API oficial?", "Não. Nosso serviço é o fornecimento da estrutura empresarial. A configuração da API e o gerenciamento de campanhas ficam a cargo do cliente."],
          ["Vocês atendem clientes internacionais?", "Sim. A equipe atende clientes no Brasil e no exterior pelo WhatsApp comercial, com suporte 24 horas."],
          ["Como consultar disponibilidade?", "Selecione a categoria no catálogo e continue pelo WhatsApp. A equipe confirma a disponibilidade, o preço e as condições da estrutura escolhida."],
        ] },
      ],
    },
    reviews: { title: "Depoimentos de clientes", previous: "Depoimento anterior", next: "Próximo depoimento", image: "Imagem de feedback autorizada" },
  },
  en: {
    about: {
      label: "About Império Digital", title: "A solid foundation for your digital business.",
      photoAlt: "Illustrative scene of two professionals talking in a digital studio.",
      body: "We supply Business Manager structures for companies working in digital advertising and customer communications.",
      detail: "In our first year, we have served agencies, media buyers and businesses in Brazil and abroad. Our team helps you choose a structure and explains the terms of each purchase.",
    },
    benefitsTitle: "What comes with your structure",
    benefits: [
      ["Verified BMs", "Verified business structures for digital operations."],
      ["24-hour support", "Sales assistance and customer support."],
      [`${BUSINESS.clients} customers served`, "One year of experience in the digital market."],
      ["Scalability", "A range of capacities for different business needs."],
      ["Commercial warranty", "Coverage for restrictions under the agreed terms."],
      ["Payment flexibility", "Pay with Pix, credit card or cryptocurrency."],
    ],
    demo: {
      label: "Illustrative demo", title: "From setup to conversation.", intro: "Explore how a business can use its structure to communicate with customers on WhatsApp.",
      steps: [
        ["Business Manager", "The business organizes its assets and manages access permissions."],
        ["Official API", "The business sets up its integration with the official WhatsApp Business API, subject to eligibility."],
        ["WhatsApp", "The business sends an authorized communication in accordance with platform policies."],
        ["Customer", "The customer who opted in receives the message in their conversation with the business."],
      ],
      play: "Play demo", pause: "Pause demo",
      display: [["Business Manager", "Business structure"], ["Official API", "Business connection"], ["WhatsApp Business", "Authorized message"], ["Business conversation", "Message received"]],
      message: "Hello! The update you requested is ready.",
      scope: "Império Digital supplies the business structure. The customer handles API setup, campaign management and messaging. Meta determines eligibility, approvals and limits.", contact: "Talk to our team",
    },
    purchase: {
      label: "Acquisition", title: "From selection to delivery.", intro: "You can arrange every step directly with our team on WhatsApp.",
      steps: [
        ["Choose a category", "Find the BM that fits your operation."],
        ["Check availability", "Speak to our sales team on WhatsApp."],
        ["Confirm the terms", "Agree on price, eligibility, delivery timing and the authorized supply procedure."],
        ["Make your payment", "Select a payment method with our team."],
        ["Receive your structure", "Delivery follows the agreed terms and depends on product availability."],
      ],
      payment: "Payment methods", methods: ["Pix", "Credit card", "Cryptocurrency"], conditions: "Our sales team confirms payment terms directly with you.",
      warranty: "48-hour commercial warranty", coverage: "The warranty covers BM deactivation or restrictions under your agreement with Império Digital. Confirm the terms and how to make a claim before purchasing.",
    },
    faq: {
      title: "Frequently asked questions", intro: "Find answers about business structures, the buying process and support.", contact: "Talk to our team", groupsLabel: "Question topics",
      groups: [
        { title: "Structures", questions: [
          ["What is a Business Manager?", "It is a business structure for organizing digital assets and managing access permissions on Meta."],
          ["Which categories do you offer?", "We offer BM 250, 2K, 10K, 100K and Unlimited. Our team confirms the availability of each category when you enquire."],
          ["What does business verification mean?", "Verification concerns the documentation of the business associated with the structure. Meta separately evaluates access to features, eligibility and any restrictions."],
          ["How does messaging capacity work?", "The numbers identify commercial categories. Actual capacity, measurement, counting window and eligibility depend on platform conditions and must be confirmed before purchase. Unlimited is also subject to these controls."],
        ] },
        { title: "Purchasing", questions: [
          ["How do I purchase a BM?", "Choose a BM and speak to our team on WhatsApp to confirm availability, eligibility, price and the supply procedure. After payment, delivery follows the agreed authorized procedure."],
          ["When will my structure be delivered?", "Delivery timing depends on product availability. Our team confirms it before you purchase."],
          ["Which payment methods do you accept?", "We accept Pix, credit cards and cryptocurrency. You agree on the terms directly with our team."],
          ["How does the 48-hour warranty work?", "Império Digital’s commercial warranty covers BM deactivation or restrictions under the agreed terms. Our team explains coverage and the procedure before purchase."],
        ] },
        { title: "Support", questions: [
          ["Does Império Digital send messages for me?", "No. We supply the business structure. The company operating the BM is responsible for sending messages, obtaining recipients’ consent and complying with platform policies."],
          ["Will you set up the official API?", "No. We supply the business structure. The customer handles API setup and campaign management."],
          ["Do you serve international customers?", "Yes. We serve customers in Brazil and abroad through our business WhatsApp, with 24-hour support."],
          ["How can I check availability?", "Choose a category in the catalog and continue on WhatsApp. Our team confirms availability, price and the terms of the structure you selected."],
        ] },
      ],
    },
    reviews: { title: "Customer testimonials", previous: "Previous testimonial", next: "Next testimonial", image: "Authorized customer feedback image" },
  },
  es: {
    about: {
      label: "Sobre Império Digital", title: "Una base sólida para tu operación digital.",
      photoAlt: "Escena ilustrativa de dos profesionales conversando en un estudio digital.",
      body: "Ofrecemos estructuras empresariales Business Manager a empresas que trabajan con publicidad y comunicación digital.",
      detail: "En nuestro primer año hemos atendido a agencias, gestores de tráfico y empresas en Brasil y en el extranjero. Nuestro equipo te ayuda a elegir la estructura y aclara las condiciones de cada adquisición.",
    },
    benefitsTitle: "Qué incluye tu estructura",
    benefits: [
      ["BMs verificadas", "Estructuras empresariales verificadas para operaciones digitales."],
      ["Soporte las 24 horas", "Atención comercial y asistencia al cliente."],
      [`${BUSINESS.clients} clientes atendidos`, "Un año de experiencia en el mercado digital."],
      ["Escalabilidad", "Distintas capacidades para distintas necesidades empresariales."],
      ["Garantía comercial", "Cobertura en caso de restricción según las condiciones contratadas."],
      ["Flexibilidad de pago", "Pagos con Pix, tarjeta y criptomonedas."],
    ],
    demo: {
      label: "Demostración ilustrativa", title: "De la estructura a la conversación.", intro: "Descubre cómo una empresa puede utilizar su estructura para comunicarse con sus clientes por WhatsApp.",
      steps: [
        ["Business Manager", "La empresa organiza sus activos y administra los permisos de acceso."],
        ["API oficial", "La empresa configura su integración con la API oficial de WhatsApp Business si cumple los requisitos."],
        ["WhatsApp", "La empresa envía una comunicación autorizada de acuerdo con las políticas de la plataforma."],
        ["Cliente", "El cliente que dio su consentimiento recibe el mensaje en su conversación con la empresa."],
      ],
      play: "Reproducir demostración", pause: "Pausar demostración",
      display: [["Business Manager", "Estructura empresarial"], ["API oficial", "Conexión de la empresa"], ["WhatsApp Business", "Mensaje autorizado"], ["Conversación con la empresa", "Mensaje recibido"]],
      message: "¡Hola! La actualización que solicitaste ya está disponible.",
      scope: "Império Digital proporciona la estructura empresarial. El cliente se encarga de la configuración de la API, la gestión de campañas y el envío de mensajes. Meta define los requisitos, las aprobaciones y los límites.", contact: "Hablar con el equipo",
    },
    purchase: {
      label: "Adquisición", title: "De la elección a la entrega.", intro: "Acuerda cada paso directamente con nuestro equipo por WhatsApp.",
      steps: [
        ["Elige la categoría", "Identifica la BM que se adapte a tu operación."],
        ["Consulta la disponibilidad", "Habla con nuestro equipo comercial por WhatsApp."],
        ["Confirma las condiciones", "Acuerda el precio, los requisitos, el plazo y el procedimiento autorizado de entrega."],
        ["Realiza el pago", "Elige una de las formas de pago acordadas con el equipo."],
        ["Recibe tu estructura", "La entrega depende de la disponibilidad del producto y de las condiciones contratadas."],
      ],
      payment: "Formas de pago", methods: ["Pix", "Tarjeta de crédito", "Criptomonedas"], conditions: "El equipo comercial confirma contigo las condiciones de pago.",
      warranty: "Garantía comercial de 48 horas", coverage: "La garantía cubre situaciones de inhabilitación o restricción de la BM según lo acordado con Império Digital. Confirma las condiciones y el procedimiento antes de la compra.",
    },
    faq: {
      title: "Preguntas frecuentes", intro: "Consulta los detalles de las estructuras, el proceso de compra y la atención al cliente.", contact: "Hablar con el equipo", groupsLabel: "Temas de las preguntas",
      groups: [
        { title: "Estructuras", questions: [
          ["¿Qué es un Business Manager?", "Es una estructura empresarial que permite organizar activos digitales y administrar permisos de acceso en Meta."],
          ["¿Qué categorías ofrecen?", "Ofrecemos BM 250, 2K, 10K, 100K e Ilimitada. El equipo confirma la disponibilidad de cada categoría en el momento de la consulta."],
          ["¿Qué significa la verificación empresarial?", "La verificación se refiere a la documentación de la empresa vinculada a la estructura. Meta evalúa por separado el acceso a funciones, los requisitos y las posibles restricciones."],
          ["¿Cómo funciona la capacidad de mensajería?", "Los números identifican categorías comerciales. La capacidad efectiva, la métrica, el período de cómputo y los requisitos dependen de las condiciones de la plataforma y deben confirmarse antes de la compra. La categoría Ilimitada también está sujeta a estos controles."],
        ] },
        { title: "Compra", questions: [
          ["¿Cómo puedo adquirir una BM?", "Elige la BM y consulta al equipo por WhatsApp para confirmar la disponibilidad, los requisitos, el precio y la forma de entrega. Tras el pago, la entrega sigue el procedimiento autorizado acordado."],
          ["¿Cuál es el plazo de entrega?", "El plazo depende de la disponibilidad del producto. El equipo lo confirma antes de la compra."],
          ["¿Qué formas de pago aceptan?", "Aceptamos Pix, tarjetas de crédito y criptomonedas. Las condiciones se acuerdan con el equipo comercial."],
          ["¿Cómo funciona la garantía de 48 horas?", "La garantía comercial de Império Digital cubre casos de inhabilitación o restricción de la BM, según las condiciones acordadas. El equipo explica la cobertura y el procedimiento antes de la compra."],
        ] },
        { title: "Atención", questions: [
          ["¿Império Digital envía mensajes por mí?", "No. Proporcionamos la estructura empresarial. La empresa que opera la BM se encarga de los envíos, del consentimiento de los destinatarios y del cumplimiento de las políticas de la plataforma."],
          ["¿Configuran la API oficial?", "No. Nuestro servicio es el suministro de la estructura empresarial. El cliente se encarga de la configuración de la API y de la gestión de campañas."],
          ["¿Atienden a clientes internacionales?", "Sí. Atendemos a clientes en Brasil y en el extranjero a través de nuestro WhatsApp comercial, con soporte las 24 horas."],
          ["¿Cómo puedo consultar la disponibilidad?", "Selecciona una categoría en el catálogo y continúa por WhatsApp. El equipo confirma la disponibilidad, el precio y las condiciones de la estructura elegida."],
        ] },
      ],
    },
    reviews: { title: "Testimonios de clientes", previous: "Testimonio anterior", next: "Testimonio siguiente", image: "Imagen de opinión autorizada" },
  },
};

export type Testimonial = {
  name: string;
  quote: string;
  company?: string;
  photo?: string;
  date?: string;
  feedbackImage?: string;
  language?: SectionLanguage;
};

// Add only authorized, authentic feedback. Keep each customer's original words.
export const testimonials: readonly Testimonial[] = [];
