---
title: "My Homelab in 2026: From Running Local LLMs to Building My Own Infrastructure"
pubDate: "2026-12-29T15:26:33Z"
description: "What started as an experiment with local LLMs became a two-machine homelab for self-hosting, automation, and AI agents."
featured: true
---

As 2026 comes to an end, I wanted to close the year by talking about one of the personal tech projects I've enjoyed the most this year: my homelab.

What started as an experiment to understand how far I could go with local AI has slowly evolved into my own little infrastructure, a place where I can run services, build automations, experiment with AI agents, and, most importantly, learn.

The funny thing is that what I'm using it for today is quite different from what I originally had in mind.

Let's dive in.

<figure class="post-figure">
  <img src="/images/blog/homelab-2026/homelab-setup.webp" alt="Mesh desktop rack with an Ethernet switch above two mini PCs and an external graphics card below" width="1080" height="1440" loading="eager" decoding="async" style="max-width: min(100%, 31rem)" />
  <figcaption>My homelab setup with two GMKtec mini PCs, a TP-Link switch, and the external GPU.</figcaption>
</figure>

## What Is a Homelab?

Think of a homelab as your own little data center at home.

It doesn't necessarily involve a rack full of enterprise servers, expensive networking equipment, or a dedicated room. It can be an old laptop, a mini PC, or even a Raspberry Pi running Linux.

The idea is to have an environment where you're in control of the hardware, the operating system, the applications, and the infrastructure behind them.

What you do with it is entirely up to you.

## How It All Started

Earlier this year, I became increasingly interested in understanding AI beyond the tools we interact with every day, like ChatGPT, Claude, and Gemini.

I wanted to understand what was happening under the hood. How much computational power do these models actually need? What can I realistically run at home? How dependent do I need to be on cloud providers?

I started experimenting with three different machines:

- A Dell XPS 13 Plus, without a dedicated GPU.
- A GMKtec K8 Plus mini PC, with integrated AMD graphics.
- An ASUS ROG Strix G16, with a dedicated NVIDIA RTX 5070 laptop GPU.

I documented those experiments in a previous article, [Running LLMs Locally: No GPU vs Integrated GPU vs Dedicated GPU](https://manuelmejia.io/blog/2026/07/running-llms-locally-no-gpu-vs-integrated-gpu-vs-dedicated-gpu/).

The results were interesting, particularly how much a relatively inexpensive mini PC could accomplish. But I wanted to push things a little further.

That's when I decided to build a dedicated environment for local AI experimentation instead of relying on my everyday development machines.

## The Hardware

I wanted something compact, modular, relatively energy-efficient, and powerful enough to handle different workloads.

I ended up with two GMKtec K8 Plus mini PCs.

### 1. The Mini PCs: GMKtec K8 Plus

<figure class="post-figure">
  <img src="/images/blog/homelab-2026/gmktec-k8-plus.webp" alt="A GMKtec K8 Plus held in one hand, showing its front ports and green power button" width="1080" height="1440" loading="lazy" decoding="async" style="max-width: min(100%, 31rem)" />
  <figcaption>One of the GMKtec K8 Plus mini PCs, with the OCuLink port visible on the front.</figcaption>
</figure>

Both machines share essentially the same specifications:

| Component | Specification |
|---|---|
| Processor | AMD Ryzen 7 8845HS |
| CPU cores | 8 cores / 16 threads |
| Memory | 32 GB DDR5 per machine |
| Integrated graphics | AMD Radeon 780M |
| Storage | 1 TB SSD / 500 GB SSD |
| Operating system | Ubuntu Server 26.04 LTS |

One of the things I really like about these mini PCs is how much computing power you can get from such a small device.

For running Docker containers, databases, web applications, background services, and automations, they're more than capable for my needs.

But there's another interesting feature that made me choose this particular model: OCuLink.

### 2. The GPU: NVIDIA RTX 5060 Ti (16 GB)

Instead of building an entire desktop computer just to run local LLMs, I decided to connect an external GPU to one of my mini PCs.

Here's what that setup looks like:

- **GPU:** ASUS Dual NVIDIA GeForce RTX 5060 Ti, 16 GB VRAM.
- **External GPU dock:** MINISFORUM DEG1.
- **Power supply:** MSI MAG A650GL, 650W.
- **Connection:** OCuLink.

<figure class="post-figure">
  <img src="/images/blog/homelab-2026/rtx-5060-ti-dock.webp" alt="Close-up of the ASUS dual-fan graphics card and power supply on the external GPU dock" width="1440" height="1080" loading="lazy" decoding="async" />
  <figcaption>The ASUS RTX 5060 Ti mounted in the MINISFORUM DEG1 dock beside its MSI power supply.</figcaption>
</figure>

OCuLink allows me to connect a desktop graphics card directly to the mini PC through a PCIe connection.

I specifically went with the 16 GB version of the GPU because, when dealing with local LLMs, the amount of VRAM available can make a huge difference in the models you're able to run.

This also gives me some flexibility. If I want to upgrade the GPU in the future, I don't necessarily have to replace the entire computer.

### 3. The Network

Both machines are connected through a TP-Link 8-port Gigabit Ethernet switch.

Nothing particularly fancy here. I wanted a reliable wired connection between the servers and the rest of my home network.

My entire homelab is relatively small, which is exactly what I wanted.

## The Original Architecture

Initially, I divided the responsibilities between the two machines:

**K8-AI:** A dedicated AI inference server running Ollama, connected to the external NVIDIA GPU.

**K8-Server:** A general-purpose server responsible for running applications and services, including Open WebUI, which communicated with the AI server.

The idea was to separate the computationally expensive workloads from the applications consuming them.

I experimented with different models, quantization levels, model architectures, context sizes, and inference tools. Qwen, Gemma, GPT-OSS, Ollama, LM Studio, Open WebUI, among others.

It was fascinating to see these models running on hardware that was physically sitting in my house.

No external AI API was needed for inference. I could disconnect from the internet and still interact with the models.

But after spending months experimenting with local LLMs, I came to a realization.

## Local LLMs vs. Frontier Models

After spending several months experimenting with local LLMs, one of the biggest questions I kept asking myself was: does it actually make sense to run my own models?

Well, it depends on what you're trying to accomplish.

There is something fascinating about downloading an open-weight model, running it on your own hardware, and interacting with it without depending on an external provider. Your data can stay on your machine, you have control over the model, and you don't have to worry about external API rate limits.

But there are trade-offs.

| | Local LLMs | Frontier Cloud LLMs |
|---|---|---|
| Intelligence | Limited by your choice of model and hardware | Generally stronger at complex reasoning |
| Privacy | Data can remain entirely local | Data is processed externally |
| Cost | Hardware, electricity, and maintenance | Subscription or API usage fees |
| Internet | Can work offline | Requires connectivity |
| Maintenance | Your responsibility | Provider's responsibility |
| Control | Greater control over the model and environment | Subject to provider policies and limitations |
| Model upgrades | You manage them | Managed by the provider |

For tasks like summarization, text classification, simple automations, and processing sensitive information, local models can be perfectly sufficient.

However, when I start dealing with complex software engineering problems, large codebases, advanced reasoning, or agents that need to execute multiple steps reliably, the difference becomes much more noticeable.

And there's another factor we sometimes overlook: the value of our time.

If a more capable model can solve a complex problem in a few minutes, while a smaller local model requires multiple attempts, additional prompting, and manual corrections, which one is actually cheaper?

Running a model locally doesn't necessarily mean running it for free.

Could I invest in more GPUs and more VRAM? Absolutely. But at some point, you have to ask yourself whether you're solving an actual problem or just buying more hardware.

Of course, open-weight models will continue to improve, and hardware will become more capable. What isn't practical on my hardware today might be completely reasonable a couple of years from now.

For now, though, I've stopped looking at local AI and cloud AI as competing alternatives. I see them as complementary technologies.

Use local models where privacy, independence, and control matter most. Use frontier models where intelligence, reasoning, and reliability make the biggest difference.

The objective shouldn't be to run everything locally just because we can. It should be to use the right technology for the problem we're trying to solve.

## Running AI Models Locally vs. Running AI Agents Locally

These are two very different things.

Initially, my focus was heavily on running the models themselves. Eventually, I became more interested in what I could actually accomplish with AI.

Interestingly enough, my dedicated GPU, which was initially one of the main reasons for building this homelab, is now one of its least-used components.

My focus has shifted from **hosting the intelligence to hosting the infrastructure that makes use of that intelligence.**

You don't necessarily need to run an LLM locally to run an AI agent locally.

You can have an agent running on your own server, with access to a controlled set of tools, files, databases, and applications, while using a frontier model from providers like OpenAI, Anthropic, or Google for its reasoning capabilities.

The model provides the intelligence, but your infrastructure provides the environment in which that intelligence operates.

Of course, any information sent to that model is still leaving your infrastructure, which is an important distinction when dealing with sensitive data.

To me, this hybrid approach makes a lot of sense right now. I can take advantage of powerful AI models without having to maintain the expensive computational infrastructure required to run them, while still having control over my applications, agents, and workflows.

## How My Homelab Has Evolved

Towards the end of the year, I reorganized my infrastructure into two separate environments.

### K8-Personal

This machine is dedicated to personal projects, self-hosted applications, family-related services, and experimentation.

Some of the things I've been working on or exploring include:

- Self-hosted photo management with Immich.
- Personal data storage and backups.
- Home monitoring and automation.
- Personal AI assistants.
- Automated notifications and daily briefings.

I particularly like the idea of having software that works for me in the background, even when my laptop is closed.

Why should I have to open an application and manually check something every day if a service can do it for me and notify me when something actually needs my attention?

### K8-Work

This machine is dedicated to professional workflows and AI-powered productivity.

I'm particularly interested in building agents that can assist with things like:

- Code and pull request reviews.
- Software development workflows.
- Technical investigations.
- Information gathering and prioritization.
- Scheduled tasks and reporting.
- Repetitive engineering processes.

Tools like the Claude Agent SDK and the Model Context Protocol (MCP) are particularly interesting to me in this context.

Having two physically separate machines also allows me to establish clearer boundaries between my personal and professional environments, especially when it comes to data, credentials, and permissions.

This is probably the area of my homelab that will evolve the most in 2027.

## The Pros and Cons of Having a Homelab

It's not all sunshine and rainbows. Running your own infrastructure comes with responsibilities that you don't necessarily have when consuming cloud services.

### The Pros

- **Learning:** Nothing teaches you infrastructure quite like being responsible for your own.
- **Control:** You decide what runs, where it runs, and how it is configured.
- **Privacy:** You can keep services and their data within your own environment without unnecessarily involving third parties.
- **Flexibility:** You can experiment with virtually any technology without provisioning a new cloud server every time.
- **Availability:** Your services and automations can continue running independently of your personal computer.
- **Cost control:** You can host multiple services without paying a separate monthly hosting fee for each one.

### The Cons

- **Initial investment:** Hardware isn't free, particularly if you start getting into dedicated GPUs.
- **Electricity:** Running multiple machines around the clock comes at a cost.
- **Maintenance:** Updates, backups, hardware failures, and troubleshooting are your responsibility.
- **Security:** You're responsible for protecting your infrastructure and everything that has access to it.
- **Reliability:** A power outage, an internet disruption, or a hardware failure can affect your services.
- **Time:** Sometimes a simple experiment turns into an entire Saturday troubleshooting Linux.

That last one is particularly dangerous if you're the kind of person who enjoys troubleshooting Linux.

## A New Challenge: Security in the Age of AI Agents

Something I've been paying much more attention to lately is security.

Running a web application on your home server is one thing. Running an autonomous AI agent that has access to repositories, files, APIs, and a terminal is a completely different story.

What happens if someone gains unauthorized access to that machine? What happens if an agent executes something it shouldn't? How do you detect unusual activity while you're sleeping?

These are some of the questions I'm currently working through.

I'm exploring infrastructure monitoring, unauthorized login detection, file integrity monitoring, independent health checks, and ways to restrict what individual agents can access.

We tend to focus a lot on making AI agents more capable, giving them more tools, more permissions, and more autonomy. But I think we should be putting just as much effort into securing the environments in which they operate.

The more capable these agents become, the more important the infrastructure around them becomes.

## Do You Need a Homelab?

No.

But if you're passionate about technology, I genuinely recommend having some kind of personal environment where you can experiment.

You don't need to start with two mini PCs and a dedicated GPU. Take that old laptop you have sitting in a closet, install Linux on it, set up Docker, and deploy your first application.

From there, let your curiosity decide what's next.

As software engineers, we sometimes spend so much time working within a specific stack, solving business problems, and meeting deadlines that we don't give ourselves enough room to explore technology simply because we're curious about it.

A homelab gives you that space.

You can break things, try a different operating system, experiment with a new architecture, deploy something you've built, or explore a technology that has absolutely nothing to do with your day job.

There's no sprint, no deadline, no backlog, and no stakeholder asking when the feature will be ready.

And if something goes wrong, well, at least it's your own production environment.

## Final Thoughts

Looking back at 2026, the most valuable thing about building my homelab wasn't the hardware, the ability to run LLMs locally, or even the services I've been able to host.

It was the learning process.

I started the year wanting to understand AI better, and along the way, I ended up exploring hardware, networking, Linux servers, containerization, self-hosting, automation, AI agents, and cybersecurity.

I have no doubt that what my homelab looks like today will be quite different by the end of 2027. And that's part of the fun.

In an industry that's evolving as fast as ours, I think one of the best investments we can make as engineers is giving ourselves the time and space to remain curious.

You don't need the latest hardware, a massive budget, or a perfectly defined project. You just need a place to start and something you're curious about.

Build something. Break something. Learn something.

And if you already have a homelab, I'd love to hear what you're running and how your setup has evolved.

Happy New Year, and happy experimenting!
