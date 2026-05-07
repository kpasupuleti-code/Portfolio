import { useEffect, useRef } from "react";
import Head from "next/head";
// Animations
// import {parallaxBlockImages,revealWhenScroll, revealFromCenter} from "../../components/utils/animation";
// Project building blocks
import ProjectCover from "../../components/projects/projectCover";
import ProjectBlock from "../../components/projects/projectBlock";
import ProjectFooter from "../../components/projects/projectFooter";
import newrelicCoverHero1 from "../../public/assets/goaigua-cover-hero-1 (2).png";
import newrelicCoverBackground from "../../public/assets/goaigua-cover-background.jpg";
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
        <title>Kalyan Pasupuleti - Portfolio - Ford Motors</title>
        <meta name="description" content="Projects and use cases working at New Relic as a Senior Product Designer"/>
        <link rel="preload" href="/assets/  " as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-2.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-hero-3.png" as="image" />
        <link rel="preload" href="/assets/newrelic-cover-background.jpg" as="image" />

      </Head>
      <div className={`mb-48`} >
        <ProjectCover
          title="Client"
          subtitle="Ford Motors"
          role="Java Full Stack Developer"
          client="Ford Motors"
          heroImage={newrelicCoverHero1}
          heroImages={[newrelicCoverHero1]}
          className="reveal-hero-1"
          backgroundImage={newrelicCoverBackground}
          url="www.ford.com"
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
          texts={[
            "About the Client",
            "Ford Motor Company is a global automobile company that designs, manufactures, markets, and services cars, trucks, utility vehicles, and Lincoln luxury vehicles. Ford Credit also provides automotive financing products through dealers and customer-facing financial services. "      ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#22222E"
         //images={[newrelicEntity1, newrelicEntity2, newrelicEntity3, newrelicEntity4, newrelicEntity5, newrelicEntity6, newrelicEntity7]}
          texts={[
            "Project I Worked On",
            "I worked on enterprise Java-based applications supporting automotive business workflows, backend service integrations, and customer-facing application features. The project involved maintaining and enhancing Java web applications, migrating legacy Struts modules toward Spring MVC, building microservices, and integrating backend services through REST and SOAP APIs.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
          //images={[newrelicNavigation1, newrelicNavigation4, newrelicNavigation2, newrelicNavigation3 ]}
          texts={[
            "My Role and Responsibilities",
            "As a Senior Java Developer, I designed and developed Java web applications using Struts 2, Spring MVC, Spring Boot, Hibernate, JPA, JSP, and Angular 8. I worked on action classes, interceptors, custom validators, reusable Angular components, REST/SOAP integrations, database mappings, and performance tuning. I also participated in Agile sprints, code reviews, defect resolution, API security scans, microservices development, cloud application support, and collaboration with QA, DevOps, and business stakeholders.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#284879"
          //images={[newrelicHomepage1, newrelicHomepage2, newrelicHomepage3, newrelicHomepage4, newrelicHomepage5]}
          texts={[
            "My Impact",
            "I helped improve application maintainability by migrating parts of the legacy Struts application to Spring MVC and building scalable Spring Boot microservices. I contributed to better application performance by profiling slow modules, improving memory and thread management, and optimizing database interactions using Hibernate and JPA. I also improved application quality and security by supporting API scans, adding validations, resolving defects with testers, and strengthening cloud-based application security practices in AWS environments.",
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
            "Backend: Java 11, Spring Boot, Spring MVC, Struts 2, Hibernate, JPA, Microservices Frontend: Angular 8, TypeScript, HTML5, CSS3, JavaScript, Bootstrap, JSP APIs & Integration: REST APIs, SOAP Web Services, JAX-RS, Apache CXF, Jersey, JSON Cloud & DevOps: AWS, PCF, Jenkins, Maven, Git, WebLogic Database: SQL, Hibernate ORM, JPA Entity Beans Testing & Tools: JUnit, WireMock, Swagger, 42Crunch API Scan, JIRA, Rally, Splunk Messaging: RabbitMQ",
          ]}
        />
         <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
          //images={[newrelicFigmaWorkflow1,newrelicFigmaWorkflow2,newrelicFigmaWorkflow3]}
          texts={[
            "How I Enjoyed Working on This Project",
            "I enjoyed working on this project because it gave me strong experience in both legacy modernization and modern Java microservices development. I liked working on Struts-to-Spring migration, building REST APIs, creating Angular components, and improving application performance. This project helped me grow as a full-stack Java developer because I worked across backend services, frontend components, cloud platforms, security scans, testing, and Agile delivery. It was a valuable experience because I could contribute to real enterprise automotive applications while improving system stability, maintainability, and user experience.",
          ]}
        />
      </div>
      
    </>
  );
}

//#DFE4EB 1 2 3  284879 4 white 5 22222E 6