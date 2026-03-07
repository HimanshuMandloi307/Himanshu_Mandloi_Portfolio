
import React from "react"
import { Card, CardContent } from "./components/ui/card"
import { Button } from "./components/ui/button"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, FileText } from "lucide-react"

const skills = [
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { name: "Terraform", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
  { name: "Jenkins", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
  { name: "Grafana", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" }
]

export default function Portfolio(){

  return (
    <div style={{fontFamily:"Arial",color:"white",padding:40,maxWidth:1200,margin:"auto"}}>

      <div style={{marginBottom:40}}>
        <h1>Himanshu Mandloi</h1>
        <p>DevOps Engineer | AWS | Kubernetes | Terraform | CI/CD</p>
      </div>

      <div style={{display:"flex",gap:10,marginBottom:40}}>
        <Button><Github size={16}/> GitHub</Button>
        <Button><Linkedin size={16}/> LinkedIn</Button>
        <Button><Mail size={16}/> Contact</Button>
        <Button><FileText size={16}/> Resume</Button>
      </div>

      <h2>DevOps Stack</h2>

      <div style={{display:"flex",flexWrap:"wrap",gap:30,marginTop:20}}>
        {skills.map(skill=>(
          <motion.div key={skill.name} whileHover={{scale:1.2}}>
            <img src={skill.icon} width="60"/>
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>

      <h2 style={{marginTop:50}}>Featured Work</h2>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:20}}>

        <Card>
          <CardContent>
            <h3>AWS EKS Platform</h3>
            <p>Managed Kubernetes cluster running microservices.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3>CI/CD Pipelines</h3>
            <p>Automated Docker build and deployment pipelines.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h3>Terraform Infrastructure</h3>
            <p>Provisioned AWS infrastructure using Terraform.</p>
          </CardContent>
        </Card>

      </div>

      <div style={{marginTop:60,textAlign:"center",opacity:0.6}}>
        © {new Date().getFullYear()} Himanshu Mandloi
      </div>

    </div>
  )
}
