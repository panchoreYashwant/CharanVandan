"use client";

import {
  CheckCircleOutlined,
  HeartOutlined,
  SafetyCertificateOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { Avatar, Box, Chip, Divider, Rating } from "@mui/material";
import {
  Button,
  Card,
  ConfigProvider,
  Form,
  Input,
  Progress,
  Statistic,
  Tag,
} from "antd";

const campaigns = [
  {
    title: "Sacred Annadaan Seva",
    location: "Prayagraj Sangam",
    description:
      "Fresh satvik meals for sadhus, pilgrims, and families during sacred yatra days.",
    progress: 72,
    accent: "from-orange-500 to-amber-400",
  },
  {
    title: "Restore Heritage Temples",
    location: "Kashi and Braj",
    description:
      "Community-backed restoration for temples that preserve devotion, culture, and local livelihoods.",
    progress: 58,
    accent: "from-rose-500 to-orange-400",
  },
  {
    title: "Monthly Blessings Circle",
    location: "Verified NGO Network",
    description:
      "Recurring support for food, shelter, medicine, and transparent on-ground relief updates.",
    progress: 84,
    accent: "from-emerald-500 to-teal-400",
  },
];

const steps = [
  "Choose a verified cause",
  "Donate securely",
  "Funds move on ground",
  "Track your impact",
];

const testimonials = [
  {
    name: "Ritika Sharma",
    role: "Monthly donor",
    quote:
      "The updates make every donation feel personal. I can see meals being served and understand the real impact.",
  },
  {
    name: "Amit Tiwari",
    role: "Volunteer",
    quote:
      "CharanVandan combines devotion with execution. The campaigns are simple, transparent, and deeply human.",
  },
];

export default function LandingPage() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#d97706",
          borderRadius: 18,
          fontFamily: "var(--font-geist-sans), Inter, sans-serif",
        },
      }}
    >
      <main className="min-h-screen overflow-x-hidden bg-[#fffaf1] text-stone-950">
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
            <a href="#home" className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-amber-600 text-xl font-black text-white shadow-lg shadow-amber-500/30">
                CV
              </span>
              <span>
                <span className="block text-lg font-bold">CharanVandan</span>
                <span className="hidden text-xs uppercase tracking-[0.35em] text-amber-700 sm:block">
                  Seva with trust
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex">
              <a href="#mission">Mission</a>
              <a href="#campaigns">Campaigns</a>
              <a href="#impact">Impact</a>
              <a href="#contact">Contact</a>
            </div>

            <Button type="primary" size="large" href="#contact">
              Start Giving
            </Button>
          </div>
        </nav>

        <section
          id="home"
          className="relative isolate px-5 pb-20 pt-32 sm:pt-40 lg:px-8"
        >
          <div className="absolute left-1/2 top-20 -z-10 size-[34rem] -translate-x-1/2 rounded-full bg-amber-300/30 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Chip
                color="warning"
                label="Inspired by India’s trusted spiritual crowdfunding platform"
                variant="outlined"
              />
              <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.03] tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
                Turn devotion into measurable social impact.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700">
                A modern giving experience for Annadaan, heritage restoration,
                pilgrim care, and verified NGO causes with transparent updates
                from the ground.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Button type="primary" size="large" href="#campaigns">
                  Explore Campaigns
                </Button>
                <Button size="large" href="#mission">
                  See How It Works
                </Button>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
                <Statistic title="Meals served" value={28000} suffix="+" />
                <Statistic title="Verified drives" value={42} suffix="+" />
                <Statistic title="Tax benefit" value={80} suffix="G" />
              </div>
            </div>

            <Box className="relative rounded-[2rem] border border-white bg-white/75 p-4 shadow-2xl shadow-amber-900/10 backdrop-blur">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-orange-100 via-amber-50 to-emerald-50 p-6">
                <div className="flex items-center justify-between">
                  <Tag color="orange">Live seva drive</Tag>
                  <HeartOutlined className="text-2xl text-orange-600" />
                </div>
                <h2 className="mt-8 text-3xl font-bold">
                  Annadaan at Prayagraj Sangam
                </h2>
                <p className="mt-3 text-stone-700">
                  Sponsor satvik meals for pilgrims and sadhus during sacred
                  festival days.
                </p>
                <div className="mt-8 rounded-3xl bg-white p-5 shadow-xl shadow-orange-900/5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-semibold">Campaign progress</span>
                    <span className="text-sm text-stone-500">72%</span>
                  </div>
                  <Progress percent={72} showInfo={false} strokeColor="#d97706" />
                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    {steps.map((step) => (
                      <div key={step} className="flex items-center gap-2">
                        <CheckCircleOutlined className="text-emerald-600" />
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Box>
          </div>
        </section>

        <section id="mission" className="px-5 py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">
                About / Mission
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                Built for trust, devotion, and practical help.
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  icon: <SafetyCertificateOutlined />,
                  title: "Verified NGOs",
                  text: "Every cause is screened before it reaches donors.",
                },
                {
                  icon: <ThunderboltOutlined />,
                  title: "Fast Seva Flow",
                  text: "Simple discovery, payment, receipt, and follow-up.",
                },
                {
                  icon: <HeartOutlined />,
                  title: "Human Impact",
                  text: "Campaign stories stay rooted in compassion and dignity.",
                },
              ].map((item) => (
                <Card key={item.title} className="h-full border-0 shadow-lg">
                  <div className="text-3xl text-amber-700">{item.icon}</div>
                  <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-stone-600">{item.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="campaigns" className="bg-white px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">
                  Campaigns / Services
                </p>
                <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                  Choose a cause close to your heart.
                </h2>
              </div>
              <p className="max-w-xl text-stone-600">
                Cards are redesigned from CharanVandan’s campaign idea: urgent
                verified causes, visible progress, and simple next action.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {campaigns.map((campaign) => (
                <Card key={campaign.title} className="overflow-hidden border-0 shadow-xl">
                  <div
                    className={`mb-6 h-36 rounded-3xl bg-gradient-to-br ${campaign.accent} p-5 text-white`}
                  >
                    <Tag color="gold">Tax Benefit</Tag>
                    <h3 className="mt-8 text-2xl font-bold">{campaign.title}</h3>
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                    {campaign.location}
                  </p>
                  <p className="mt-3 min-h-20 text-stone-600">
                    {campaign.description}
                  </p>
                  <Divider />
                  <Progress percent={campaign.progress} strokeColor="#d97706" />
                  <Button block type="primary" size="large" className="mt-5">
                    Donate Now
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="px-5 py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-stone-950 p-8 text-white sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-300">
                Impact
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight">
                Proof that generosity is moving.
              </h2>
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {["2,800+ donor families", "18 cities served", "4.9 donor rating", "100% update-led giving"].map(
                  (item) => (
                    <div key={item} className="rounded-3xl bg-white/10 p-5">
                      <p className="text-2xl font-bold">{item}</p>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="grid gap-5">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="border-0 shadow-lg">
                  <div className="flex items-start gap-4">
                    <Avatar sx={{ bgcolor: "#d97706" }}>
                      {testimonial.name.charAt(0)}
                    </Avatar>
                    <div>
                      <Rating value={5} readOnly size="small" />
                      <p className="mt-3 text-lg leading-8 text-stone-700">
                        “{testimonial.quote}”
                      </p>
                      <p className="mt-4 font-bold">{testimonial.name}</p>
                      <p className="text-sm text-stone-500">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-white px-5 py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-gradient-to-br from-amber-50 to-orange-100 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-amber-700">
                Contact / CTA
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight">
                Ready to sponsor a seva drive?
              </h2>
              <p className="mt-5 text-lg leading-8 text-stone-700">
                Share your interest and the CharanVandan team can guide you to
                a verified campaign, monthly giving plan, or on-ground update.
              </p>
            </div>

            <Card className="border-0 shadow-xl">
              <Form layout="vertical" requiredMark={false}>
                <Form.Item label="Full name" name="name">
                  <Input size="large" placeholder="Enter your name" />
                </Form.Item>
                <Form.Item label="Email address" name="email">
                  <Input size="large" placeholder="you@example.com" />
                </Form.Item>
                <Form.Item label="How would you like to help?" name="message">
                  <Input.TextArea
                    rows={4}
                    placeholder="Annadaan, temple restoration, monthly donation..."
                  />
                </Form.Item>
                <Button htmlType="submit" type="primary" size="large" block>
                  Request Callback
                </Button>
              </Form>
            </Card>
          </div>
        </section>
      </main>
    </ConfigProvider>
  );
}
