import { useEffect, useRef } from "react";
import Head from "next/head";
// Animations
// import {parallaxBlockImages,revealWhenScroll, revealFromCenter} from "../../components/utils/animation";
// Project building blocks
import ProjectCover from "../../components/projects/projectCover";
import ProjectBlock from "../../components/projects/projectBlock";
import ProjectFooter from "../../components/projects/projectFooter";
import newrelicCoverHero1 from "../../public/assets/figmap-cover-hero-1.png";
import newrelicCoverBackground from "../../public/assets/figmap-cover-background.jpg";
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
          subtitle="VISA"
          role="Java Developer"
          client="VISA"
          heroImage={newrelicCoverHero1}
          heroImages={[newrelicCoverHero1]}
          className="reveal-hero-1"
          backgroundImage={newrelicCoverBackground}
          url="www.VISA.com"
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#161C22"
          texts={[
            "About the Client",
            "Visa is a global leader in digital payments, enabling secure and reliable payment transactions for individuals, businesses, banks, merchants, and financial institutions. VisaNet supports high-volume transaction processing and helps power secure payment experiences across the world.",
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
            "I worked on CYBS applications related to merchant information, payment workflows, and credit card transaction services. The project involved building secure Java-based applications, REST services, Kafka-based messaging, React-based frontend features, AWS integrations, production monitoring, and secure software development practices.",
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
            "As a Senior Java Developer, I worked across the full Secure SDLC, including requirements analysis, design, development, bug fixing, QA support, and production troubleshooting. I developed applications using Spring MVC, Spring Boot, Spring Batch, Spring JDBC, Kafka, REST APIs, React.js, and AWS services. I also worked on Kafka producers, consumers, topics, partitions, consumer groups, Git-based version control, JIRA tracking, CloudWatch monitoring, Splunk log analysis, and Checkmarx security scanning.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#022D3F"
          //images={[newrelicHomepage1, newrelicHomepage2, newrelicHomepage3, newrelicHomepage4, newrelicHomepage5]}
          texts={[
            "My Impact",
            "I helped improve application reliability, security, and performance by developing REST services, integrating Kafka-based messaging, supporting production monitoring, and fixing vulnerabilities identified through Checkmarx. I contributed to smoother payment and merchant data workflows by enhancing Java services, improving frontend behavior with React, and automating merchant data processing using Python scripts. I also supported production and development teams by analyzing logs in Splunk, monitoring AWS services through CloudWatch, and following secure coding practices throughout the SDLC.",
          ]}
        />
        <ProjectBlock
          type={1}
          pushTop
          pushBottom
          backgroundColor="#00344A"
          //images={[newrelicCapabilities1,newrelicCapabilities2,newrelicCapabilities3,newrelicCapabilities4,newrelicCapabilities5]}
          texts={[
            "Tech Stack I Used",
            "Backend: Java 8, Spring Boot, Spring MVC, Spring Batch, Spring JDBC, Microservices Frontend: React.js, Redux, HTML5, CSS3, Bootstrap, SASS, JavaScript, jQuery APIs & Integration: REST APIs, JSON, Kafka Producers, Kafka Consumers, Kafka Topics, Kafka Partitions Cloud & DevOps: AWS, AWS Lambda, Amazon CloudWatch, Jenkins, Maven, Git Testing & Security: JUnit, Test Driven Development, Checkmarx, Secure SDLC Monitoring & Tools: Splunk, Log4J, JIRA, Rally Automation & Database: Python scripts, SQL",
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
            "I enjoyed working on this project because it was connected to real-time digital payments and secure financial transactions. I liked building backend services, working with Kafka messaging, improving merchant data workflows, and supporting production systems where reliability and security were very important. This project helped me grow strongly in Java, Spring Boot, Kafka, React, AWS, secure coding, production support, and payment-domain application development.",
          ]}
        />
    
      </div>
     
    </>
  );
}
