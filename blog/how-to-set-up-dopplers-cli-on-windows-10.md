---
title: "How to set up Doppler's CLI on Windows 10"
slug: "how-to-set-up-dopplers-cli-on-windows-10"
publishedAt: "2021-09-26T07:58:53.353Z"
brief: "This article is about setting up Doppler’s Command Line Interface (CLI) on a Windows 10 Personal Computer (PC). You will install Scoop package manager, use…"
coverImage: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/cover.png"
tags:
  - "Security"
  - "cli"
  - "Windows"
readTimeInMinutes: 4
canonicalUrl: "https://dpkreativ.hashnode.dev/how-to-set-up-dopplers-cli-on-windows-10"
sourceUrl: "https://dpkreativ.hashnode.dev/how-to-set-up-dopplers-cli-on-windows-10"
---

## Summary
This article is about setting up Doppler’s Command Line Interface (CLI) on a Windows 10 Personal Computer (PC). You will install [Scoop package manager](https://scoop.sh/), use Scoop to get the repo for Doppler’s CLI, then install the CLI binaries on your PC. You will then log into Doppler through its CLI, and configure Doppler for a project.

## Goals
By following this article you will learn about Scoop package manager and how to install software packages like Doppler CLI on Windows 10 with it. You will also learn how to set up and configure Doppler for a project through its CLI.

## Prerequisites
This article assumes you have some familiarity with Doppler and what it does. You can quickly find out [here](https://www.doppler.com/). You will also need the following:
- A PC with Windows 10 operating system
- Windows PowerShell 5 or later
- .NET Framework 4.5 or later
- A Doppler account. Create one [here](https://dashboard.doppler.com/register)
- Windows Terminal app (optional)

## What is Doppler’s CLI?
Doppler’s CLI is a lightweight binary provided by Doppler. It provides access to your secrets in any new environment, from local development to production. It works on almost all operating systems.

## What is Scoop package manager?
[Scoop](https://scoop.sh/) is a third-party package manager for Windows 10 similar to Chocolatey or Homebrew. It aims to eliminate things like the need to find and install dependencies, following extra setup steps to get working software, or unexpected side-effects from installing and uninstalling programs.

## Install Scoop package manager
On your PC, open Windows PowerShell and type in the following command:
```
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

In the prompt that appears, type ` A ` to accept all changes to execution policy.

![scoop1.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-01.jpg)

Then run the command:
```
iwr -useb get.scoop.sh | iex
```

![scoop-install.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-02.jpg)

Verify your installation of Scoop by running the command below:
```
scoop help
```

## Install Doppler CLI using Scoop
In your terminal, add Doppler’s scoop repo by running the command below:
```
scoop bucket add doppler https://github.com/DopplerHQ/scoop-doppler.git
```

![doppler_cli install.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-03.jpg)

Next, install Doppler by running the command:
```
scoop install doppler
```
![scoop-install2.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-04.jpg)


Verify your installation of Doppler by running the command:
```
doppler --version
```

## Log into Doppler
In your terminal, run the command below:
```
doppler login
 ```
When you grant the CLI permission to open your browser, it will automatically create and copy an auth code, and open a browser window for authentication. Paste the auth code, then click on “Next”

![auth.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-05.jpg)

In the next window, choose a memorable name for your auth token, then click “Finish Login”
![login-done.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-06.jpg)

## Create a project
In your browser, log into your [Doppler dashboard](https://dashboard.doppler.com/) and click the “+” icon to create a new project.

![project-name.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-07.jpg)

In your PC terminal, create your project folder or navigate to an existing project folder:

![create-project.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-08.jpg)

## Configure Doppler for project
In your terminal, run the command below to setup Doppler in your project’s root directory:
```
doppler setup
```
Select your project from Doppler:

![select-project.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-09.jpg)

Select a config environment:

![select-config.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-10.jpg)

Done!

![config-done.jpg](https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/how-to-set-up-dopplers-cli-on-windows-10/image-11.jpg)

## Summary
In this article, we explored how to set up Doppler’s CLI on a Windows 10 PC. You can continue the development process by adding your secrets to Doppler through the dashboard, deleting the .env file in your project, or integrating with any platforms of your choice.

## Resources
- Scoop package manager’s [GitHub repo](https://github.com/lukesampson/scoop)
- Doppler Docs - [Create a project](https://docs.doppler.com/docs/enclave-project-setup)
