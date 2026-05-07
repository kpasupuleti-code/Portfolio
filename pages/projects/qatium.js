import { useEffect, useRef } from "react";
import Head from "next/head";
// Animations
// import {parallaxBlockImages,revealWhenScroll, revealFromCenter} from "../../components/utils/animation";
// Project building blocks
import ProjectCover from "../../components/projects/projectCover";
import ProjectBlock from "../../components/projects/projectBlock";
import ProjectFooter from "../../components/projects/projectFooter";
import newrelicCoverHero1 from "../../public/assets/qatium-cover-hero-1.png";
import newrelicCoverBackground from "../../public/assets/qatium-cover-background.jpg";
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
        <title>Kalyan Pasupuleti - Portfolio - Apex Health</title>
        <meta name="description" content="Projects and use cases working at New Relic as a Senior Product Designer"/>
        <link rel="preload" href="/assets/  " as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-2.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-3.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-background.jpg" as="image" />

      </Head>
      <div className={`mb-48`} >
        <ProjectCover
          title="Client"
          subtitle="Apex Health Solutions"
          role="Java Full Stack Developer"
          client="Apex Health Solutions"
          heroImage={newrelicCoverHero1}
          heroImages={[newrelicCoverHero1]}
          className="reveal-hero-1"
          backgroundImage={newrelicCoverBackground}
          url="www.apexhealthservices.net"
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#161C22"
          texts={[
            "About the Client",
            "Apex Health Solutions is a healthcare-focused organization supporting business applications, data workflows, and enterprise services. The client needed reliable, scalable, and secure application systems to support business users, internal operations, and data-driven workflows.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#3C3B59"
         //images={[newrelicEntity1, newrelicEntity2, newrelicEntity3, newrelicEntity4, newrelicEntity5, newrelicEntity6, newrelicEntity7]}
          texts={[
            "Project I Worked On",
            "I worked on enterprise Java applications related to withholding returns, employer CRUD services, business workflows, and backend service integrations. The project involved developing scalable microservices, REST and SOAP APIs, database-driven modules, and reactive applications to improve application performance, maintainability, and service communication.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#22222E"
          //images={[newrelicNavigation1, newrelicNavigation4, newrelicNavigation2, newrelicNavigation3 ]}
          texts={[
            "My Role and Responsibilities",
            "As a Senior Java Developer, I was responsible for designing, developing, and deploying Java-based applications using Java 8, Spring Boot, JPA, JSP, IBM WebSphere, and microservices architecture. I developed RESTful APIs, worked on SOAP services, implemented Kafka-based messaging, optimized IBM DB2 queries, and supported CI/CD pipelines using Jenkins, Maven, Git, and Docker. I also worked closely with business users, QA teams, DevOps engineers, and business analysts to gather requirements, build new features, troubleshoot production issues, and deliver high-quality software in Agile sprints.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#3C3B59"
          //images={[newrelicHomepage1, newrelicHomepage2, newrelicHomepage3, newrelicHomepage4, newrelicHomepage5]}
          texts={[
            "My Impact",
            "I helped improve application scalability, performance, and reliability by developing microservices, optimizing database queries, implementing pagination for large datasets, and improving backend processing. One key impact was improving the withholding returns application performance by 40% using Java 8, Spring Boot, and reactive programming concepts. I also improved system monitoring and troubleshooting by using Elasticsearch for log analysis, strengthening exception handling, supporting production issue resolution, and automating CI/CD pipelines with Git, Jenkins, and JIRA.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#22222E"
          //images={[newrelicCapabilities1,newrelicCapabilities2,newrelicCapabilities3,newrelicCapabilities4,newrelicCapabilities5]}
          texts={[
            "Tech Stack I Used",
            "Backend: Java 8, Spring Boot, JPA, JSP, Microservices APIs & Integration: REST APIs, SOAP Web Services, XML, JSON, Kafka Reactive & Messaging: Project Reactor, Kafka-based messaging Database: IBM DB2, SQL, Stored Procedures, Indexing, Query Optimization DevOps & Build Tools: Docker, Kubernetes, Jenkins, Maven, Git Servers & Tools: IBM WebSphere, JIRA, GitHub Security & Monitoring: Spring Security, OAuth2, Elasticsearch, Logging, Exception Handling",
          ]}
        />
         <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#3C3B59"
          //images={[newrelicFigmaWorkflow1,newrelicFigmaWorkflow2,newrelicFigmaWorkflow3]}
          texts={[
            "How I Enjoyed Working on This Project",
            "I enjoyed working on this project because it gave me strong hands-on experience in building enterprise healthcare-related applications using Java, Spring Boot, microservices, Kafka, and cloud-ready deployment practices. I liked solving performance issues, improving API reliability, optimizing database queries, and supporting production systems. This project helped me grow as a backend developer because I worked closely with multiple teams, handled real business requirements, improved application performance, and contributed to stable, secure, and scalable application delivery.",
          ]}
        />
    
      </div>
      
    </>
  );
}

//#3C3B59
//#22222E