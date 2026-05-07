import { useEffect, useRef } from "react";
import Head from "next/head";
// Animations
// import {parallaxBlockImages,revealWhenScroll, revealFromCenter} from "../../components/utils/animation";
// Project building blocks
import ProjectCover from "../../components/projects/projectCover";
import ProjectBlock from "../../components/projects/projectBlock";
import ProjectFooter from "../../components/projects/projectFooter";
import newrelicCoverHero1 from "../../public/assets/newrelic-cover-hero-1.png";
import newrelicCoverBackground from "../../public/assets/newrelic-cover-background.jpg";
// Images import
/*import newrelicCoverHero from "../../public/assets/newrelic-cover-hero.png";
import newrelicCoverHero2 from "../../public/assets/newrelic-cover-hero-2.png";
import newrelicCoverHero3 from "../../public/assets/newrelic-cover-hero-3.png";

import newrelicCoverBackground from "../../public/assets/newrelic-cover-background.jpg";
import newrelicEntity1 from "../../public/assets/newrelic-entity-1.png";
import newrelicEntity2 from "../../public/assets/newrelic-entity-2.png";
import newrelicEntity3 from "../../public/assets/newrelic-entity-3.png";
import newrelicEntity4 from "../../public/assets/newrelic-entity-4.png";
import newrelicEntity5 from "../../public/assets/newrelic-entity-5.png";
import newrelicEntity6 from "../../public/assets/newrelic-entity-6.png";
import newrelicEntity7 from "../../public/assets/newrelic-entity-7.png";
import newrelicNavigation1 from "../../public/assets/newrelic-navigation-1.png";
import newrelicNavigation2 from "../../public/assets/newrelic-navigation-2.png";
import newrelicNavigation3 from "../../public/assets/newrelic-navigation-3.png";
import newrelicNavigation4 from "../../public/assets/newrelic-navigation-4.png";
import newrelicHomepage1 from "../../public/assets/newrelic-homepage-1.png";
import newrelicHomepage2 from "../../public/assets/newrelic-homepage-2.png";
import newrelicHomepage3 from "../../public/assets/newrelic-homepage-3.png";
import newrelicHomepage4 from "../../public/assets/newrelic-homepage-4.png";
import newrelicHomepage5 from "../../public/assets/newrelic-homepage-5.png";
import newrelicCapabilities1 from "../../public/assets/newrelic-capabilities-1.png";
import newrelicCapabilities2 from "../../public/assets/newrelic-capabilities-2.png";
import newrelicCapabilities3 from "../../public/assets/newrelic-capabilities-3.png";
import newrelicCapabilities4 from "../../public/assets/newrelic-capabilities-4.png";
import newrelicCapabilities5 from "../../public/assets/newrelic-capabilities-5.png";
import newrelicFigmaWorkflow1 from "../../public/assets/newrelic-figma-workflow-1.png";
import newrelicFigmaWorkflow2 from "../../public/assets/newrelic-figma-workflow-2.png";
import newrelicFigmaWorkflow3 from "../../public/assets/newrelic-figma-workflow-3.png";*/

import qatiumCoverBackground from "../../public/assets/qatium-cover-background.jpg";

export default function NewRelic(props) {
  useEffect(() => {
    // scroll to top on page load
    window.scrollTo(0, 0);
  },[]);
  
  const animateUI = () => {
    revealFromCenter(".reveal-hero-1");
    parallaxBlockImages(".parallax-block-1");
    parallaxBlockImages(".parallax-block-2");
    parallaxBlockImages(".parallax-block-3");
    parallaxBlockImages(".parallax-block-4");
    parallaxBlockImages(".parallax-block-5");
    revealWhenScroll();
  };

  return (
    <>
      <Head>
        <title>Kalyan Pasupuleti - Portfolio - Breakthru Bevarages</title>
        <meta name="description" content="Projects and use cases working at New Relic as a Senior Product Designer"/>
        <link rel="preload" href="/assets/  " as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-2.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-3.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-background.jpg" as="image" />

      </Head>
      <div className={`mb-48`} >
        <ProjectCover
          title="Client"
          subtitle="Breakthru Beverage Group"
          role="Senior Java Developer"
          client="Breakthru Beverage Group"
          heroImage={newrelicCoverHero1}
          heroImages={[newrelicCoverHero1]}
          className="reveal-hero-1"
          backgroundImage={newrelicCoverBackground}
          url="www.breakthrubev.com"
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#161C22"
          texts={[
            "About the Client",
            "Breakthru Beverage Group is a beverage distribution and account services organization that supports suppliers, retailers, restaurants, and hospitality customers through ordering, delivery, portfolio management, and customer service operations.",
            "The platform helps business users manage beverage orders, account information, product availability, delivery workflows, and reporting in one place. It improves visibility across sales, operations, and customer service teams while supporting faster and more reliable account service.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
         //images={[newrelicEntity1, newrelicEntity2, newrelicEntity3, newrelicEntity4, newrelicEntity5, newrelicEntity6, newrelicEntity7]}
          texts={[
            "Project I Worked On",
            "I worked on a Beverage Portal designed to support business users with customer account management, order workflows, product information, reporting, and backend service integrations. The platform helped streamline operational processes by connecting customer portals, backend systems, billing workflows, and real-time data services through secure APIs and scalable Java-based applications",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#00344A"
          //images={[newrelicNavigation1, newrelicNavigation4, newrelicNavigation2, newrelicNavigation3 ]}
          texts={[
            "My Role and Responsibilities",
            "As a Senior Java Developer, I was responsible for designing, developing, and maintaining backend services using Java, Spring Boot, Struts 2, Hibernate, and microservices architecture. I developed RESTful APIs, optimized database queries, supported production issue resolution, contributed to CI/CD automation, and worked closely with product owners, QA teams, and business stakeholders in Agile sprints I also worked on containerized deployments, cloud-based infrastructure, application monitoring, exception handling, and secure integration between frontend systems and backend services.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
          //images={[newrelicHomepage1, newrelicHomepage2, newrelicHomepage3, newrelicHomepage4, newrelicHomepage5]}
          texts={[
            "How I Enjoyed Working on This Project",
            "I enjoyed working on this project because it gave me the opportunity to contribute to a real enterprise platform used for business-critical operations. I liked solving backend performance issues, building secure APIs, improving deployment pipelines, and working with cloud and container technologies. This project helped me strengthen my skills in Java, Spring Boot, microservices, AWS, CI/CD, and production support while collaborating with cross-functional teams in an Agile environment. It was a great experience because I could see how my work improved system reliability, delivery efficiency, and user experience.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#00344A"
          //images={[newrelicCapabilities1,newrelicCapabilities2,newrelicCapabilities3,newrelicCapabilities4,newrelicCapabilities5]}
          texts={[
            "My Impact",
            "I contributed to improving platform reliability, scalability, and delivery speed by building modular backend services, optimizing SQL queries, improving API performance, and strengthening CI/CD pipelines. I helped reduce manual deployment effort through Jenkins automation and supported high availability by deploying applications across AWS, Docker, Kubernetes, OpenShift, WebSphere, Tomcat, and EKS environments. My work also improved troubleshooting efficiency through better logging, exception handling, monitoring, and production support practices.",
          ]}
        />
         <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
          //images={[newrelicFigmaWorkflow1,newrelicFigmaWorkflow2,newrelicFigmaWorkflow3]}
          texts={[
            "Tech Stack I Used",
            "Backend: Java 15, Spring Boot, Spring MVC, Struts 2, Hibernate, JPA, Microservices APIs & Integration: REST APIs, SOAP, JAX-WS, JAXB, IBM MQ, Kafka, ActiveMQ Cloud & DevOps: AWS, EC2, Lambda, RDS, DynamoDB, Aurora, RedShift, ElastiCache, Jenkins, Docker, Kubernetes, OpenShift, EKS Databases: Oracle, PostgreSQL, SQL, PL/SQL, MongoDB Servers & Tools: IBM WebSphere, Apache Tomcat, Maven, Git, JIRA, Confluence, SonarQube Monitoring & Automation: Cloud monitoring, health checks, Python scripts, Ansible",
          ]}
        />
    
      </div>

    </>
  );
}
