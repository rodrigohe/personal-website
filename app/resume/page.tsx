import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function Page() {
  return (
    <div className="font-[family-name:var(--font-geist-mono)]">
      <div className="max-w-4xl mx-auto p-8 shadow-lg mt-10">
        {/* <!-- Header --> */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">Rodrigo He</h1>
          <div className="text-right">
            <div className="flex gap-4 items-center sm:flex-row">
              <a href="mailto:contact@rodrigohe.ca">
                <FontAwesomeIcon icon={faEnvelope} className="w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/rodrigo-he/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faLinkedin} className="w-6" />
              </a>
              <a
                href="https://github.com/rodrigohe"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={faGithub} className="w-6" />
              </a>
              <Link
                href="/"
              >
                <FontAwesomeIcon icon={faGlobe} className="w-6" />
              </Link>
            </div>
          </div>
        </div>

        {/* <!-- Work Experience Section --> */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Work Experience</h2>

          <div className="mb-6">
            <div className="flex justify-between">
              <h3 className="text-xl font-bold">ETL Developer, Co-op</h3>
              <h3 className="text-xl font-bold">Victoria, BC</h3>
            </div>
            <div className="flex justify-between">
              <p>
                <a
                  href="https://www.bcpensioncorp.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BC Pension Corporation
                </a>
              </p>
              <p>May 2023 - Dec. 2023</p>
            </div>
            <div className="mt-3">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Engineered and deployed ETL pipelines, ensured seamless integration of new data sources using MS SQL Server and SSIS</li>
                <li>Optimized daily ETL completion by 28% (2.5 hours) by restructuring job execution order based on dependency analysis</li>
                <li>Designed, developed, and debugged new and existing procedures and views using T-SQL to enhance database functionality</li>
                <li>Developed, tested, and implemented PowerShell and Python automation scripts, streamlining workflows for the Analytics team</li>
                <li>Partnered with Data Scientists and Analysts to enhance data quality and usability across key data-warehouse dimensions</li>
                <li>Authored comprehensive onboarding materials for ETL interns, covering coding standards, deployment procedures, and proprietary tools</li>
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between">
              <h3 className="text-xl font-bold">Technical Business Analyst, Co-op</h3>
              <h3 className="text-xl font-bold">Victoria, BC</h3>
            </div>
            <div className="flex justify-between">
              <p>
                <a
                  href="https://www.bci.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BC Investment Management Corporation
                </a>
              </p>
              <p>Sep. 2022 - Apr. 2023</p>
            </div>
            <div className="mt-3">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Developed and delivered bug fixes and additional features for various financial valuation applications built on the Appian low-code platform, enhancing functionality and ensuring alignment with business needs</li>
                <li>Collaborated with cross-functional stakeholders to gather requirements, and implement tailored technical solutions</li>
                <li>Delivered system solutions to clients through clear verbal communication and well-structured documentation, securing consensus for application enhancements and issue resolutions</li>
                <li>Authored and maintained operational support models and technical user guides using Jira and Confluence, ensuring seamless knowledge transfer and system continuity</li>
                <li>Participated in Agile development cycles to manage user stories and tasks, supporting Product Owners in maintaining prioritized and actionable backlogs</li>
              </ul>
            </div>
          </div>
        </section>

        {/* <!-- Projects Section --> */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Projects</h2>

          <div className="mb-6">
            <h3 className="text-xl font-bold">
              <a
                href="https://github.com/vikesplace/vikesplace"
                target="_blank"
                rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} className="inline w-5 mr-1" /> VikesPlace
              </a>
            </h3>
            <p>FastAPI, ElasticSearch, Kafka, MongoDB, PostgreSQL, Neo4J, Docker</p>
            <div className="mt-3">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Developed a full-stack marketplace application, modeled after Facebook Marketplace, exclusively for UVic students</li>
                <li>Implemented advanced search functionality using the ELK stack (Elasticsearch, Logstash, and Kibana)</li>
                <li>Containerized application components with Docker to improve maintainability and ensure cross-environment compatibility</li>
                <li>Designed and built a custom recommendation system leveraging Neo4J and Elasticsearch, providing personalized recommendations based on user browsing history and proximity</li>
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold">
              <a
                href="https://github.com/uvic-teach/project-m1-team1"
                target="_blank"
                rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} className="inline w-5 mr-1" /> MisterED - The One Piece
              </a>
            </h3>
            <p>Flask, React, MS SQL, Docker, Azure</p>
            <div className="mt-3">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Developed a microservice-based application to manage waitlists for a mock Emergency Department, leveraging Python (Flask) for the backend and React for the frontend</li>
                <li>Implemented containerized deployment using Docker and Azure Service App, integrating Azure SQL Database for scalable cloud hosting</li>
                <li>Enhanced system modularity and maintainability by adhering to microservice architecture principles</li>
              </ul>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-bold">
              <a
                href="https://github.com/rodrigohe/python-cli-secure-messaging"
                target="_blank"
                rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} className="inline w-5 mr-1" /> CLI Secure Messaging
              </a>
            </h3>
            <p>Python, Git</p>
            <div className="mt-3">
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Designed and developed a secure command-line messaging application with end-to-end encryption using Python, ensuring confidentiality and integrity in real-time communication</li>
                <li>Implemented Signal&apos;s Extended Triple Diffie-Hellman (X3DH) and AES-GCM, supporting perfect forward secrecy</li>
                <li>Simplified user experience by building CLI commands for seamless message sending, receiving, and key management</li>
              </ul>
            </div>
          </div>

        </section>

        {/* <!-- Skills Section --> */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Skills</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><b>Languages</b>: Python, Java, TypeScript/JavaScript, C, HTML, CSS</li>
            <li><b>Technologies</b>: Flask, FastAPI, Docker, Micrsoft SQL Server, PostgreSQL, REST, MongoDB, MySQL React.js, Next.js, Pytest, JUnit, Selenium, scikit-learn, Appian, ELK</li>
            <li><b>Developer Tools</b>: Git, VS Code, Subversion, LaTeX, Postman, Jira, Confluence</li>
          </ul>
        </section>

        {/* <!-- Education Section --> */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Education</h2>
          <div className="mb-6">
            <div className="flex justify-between">
              <h3 className="text-xl font-bold">University of Victoria</h3>
              <h3 className="text-xl font-bold">Victoria, BC</h3>
            </div>
            <div className="flex justify-between">
              <p>Bachelor of Software Engineering</p>
              <p>2018 - 2024</p>
            </div>
            <p className="text-sm"><b>Relevant Courses</b>: Data Structures and Algorithms, Artificial Intelligence, Database Systems, Data Mining, Systems for Massive Datasets, Software Testing, Security Engineering, Computer Vision, Blockchain Technologies</p>
          </div>
        </section>

        {/* <!-- Certifications Section --> */}
        {/* <section>
          <h2 className="text-2xl font-semibold border-b pb-2 mb-4">Certifications</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>AWS Certified Developer - Associate</li>
            <li>Certified Scrum Developer (CSD)</li>
            <li>Microsoft Certified: Azure Developer Associate</li>
          </ul>
        </section> */}
      </div>

      {/* <!-- Print Button --> */}
      {/* <div className="flex justify-center mt-8 no-print">
        <button>helo</button>
      </div> */}
    </div>
  )
}