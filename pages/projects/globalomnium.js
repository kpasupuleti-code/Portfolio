import { useEffect, useRef } from "react";
import Head from "next/head";
// Animations
// import {parallaxBlockImages,revealWhenScroll, revealFromCenter} from "../../components/utils/animation";
// Project building blocks
import ProjectCover from "../../components/projects/projectCover";
import ProjectBlock from "../../components/projects/projectBlock";
import ProjectFooter from "../../components/projects/projectFooter";
import newrelicCoverHero from "../../public/assets/global-omnium-cover-hero.png";
import newrelicCoverBackground from "../../public/assets/global-omnium-cover-background.jpg";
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
        <title>Kalyan Pasupuleti - Portfolio - Nike</title>
        <meta name="description" content="Projects and use cases working at New Relic as a Senior Product Designer"/>
        <link rel="preload" href="/assets/  " as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-2.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-3.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-background.jpg" as="image" />

      </Head>
      <div className={`mb-48`} >
        <ProjectCover
          title="Client"
          subtitle="Nike"
          role="Java Full Stack Developer"
          client="NIKE"
          heroImage={newrelicCoverHero}
          heroImages={[newrelicCoverHero]}
          className="reveal-hero-1"
          backgroundImage={newrelicCoverBackground}
          url="www.nike.com"
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#161C22"
          texts={[
            "About the Client",
            "Nike, Inc. is a global retail and consumer brand focused on footwear, apparel, sports products, and digital customer experiences. The client required reliable, scalable, and secure enterprise applications to support customer-facing workflows, backend services, and business operations.",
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
            "I worked on a client-facing enterprise application that supported core business functionality, payment-related workflows, user access, and backend service integrations. The project involved Java application development, Spring Boot microservices, Kafka-based messaging, AWS hosting, WebSphere deployments, security scanning, and production troubleshooting.",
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
            "As a Java Developer, I was responsible for developing Java-based application modules, handling exceptions, writing service-layer and DAO-layer logic, and supporting backend integrations. I implemented Core Java concepts such as multithreading, concurrency, exception handling, and collections. I also worked on AWS-hosted environments, Kafka producer and consumer APIs, WebSphere deployment, JUnit and Mockito test cases, Oracle IAM, HP Fortify scans, and issue tracking through HP ALM.",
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
            "I helped improve application reliability by debugging production issues, analyzing logs, resolving payment-related problems, and strengthening exception handling. I contributed to secure application delivery by scanning code with HP Fortify, identifying true security findings, prioritizing issues based on OWASP Top 10, and ensuring safer builds before release. I also supported cloud and DevOps improvements by helping with AWS hosting, Lambda-based serverless solutions, Aurora database setup, RedShift reporting pipelines, Ansible automation, ROSA/Kubernetes deployments, Redis caching, and monitoring improvements.",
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
            "Backend: Java 8, Spring Boot, Spring Cloud, Microservices, MVC, JSP Frontend: React, HTML5, CSS3, JavaScript, Bootstrap APIs & Integration: RESTful APIs, Kafka Producer APIs, Kafka Consumer APIs, XSL, XSD, Request/Response Mapping Cloud & DevOps: AWS, AWS Lambda, Aurora, RedShift, Ansible, ROSA, Kubernetes, Jenkins, Maven, Git Database & Security: SQL, Oracle IAM, HP Fortify, OWASP Top 10 Testing & Tools: JUnit, Mockito, PowerMock, HP ALM, WebSphere, WebLogic, UML",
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
            "I enjoyed working on this project because it gave me strong hands-on experience with enterprise Java development, cloud deployment, security scanning, and production troubleshooting. I liked solving real application issues, improving backend reliability, writing test cases, and working with AWS, Kafka, WebSphere, and Spring Boot. This project helped me grow as a Java developer because I worked on both application development and operational support, including debugging, deployment, security, testing, and performance improvements.",
          ]}
        />
    
      </div>
      
    </>
  );
}

//#3C3B59
//#22222E