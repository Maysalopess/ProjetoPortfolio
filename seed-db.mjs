import pkg from 'pg';
const { Client } = pkg;
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

async function seed() {
  const client = new Client({
    connectionString: DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('✅ Conectado ao PostgreSQL');

    // Limpar tabelas existentes (se já existirem)
    await client.query('DELETE FROM subjects');
    await client.query('DELETE FROM projects');
    await client.query('DELETE FROM "portfolioInfo"');

    // Inserir matérias de exemplo
    const subjects = [
      {
        name: 'Business Intelligence e Big Data',
        professor: 'Alexandre Aparecido Bernardes',
        year: 2025,
        description: 'Estudo de técnicas e ferramentas para análise de grandes volumes de dados e geração de inteligência empresarial.',
        content: 'Conceitos de BI, Data Warehouse, ETL, análise de dados em larga escala, ferramentas de visualização.',
        projects: 'Projeto de análise de dados com Python, criação de dashboards interativos.',
        technologies: JSON.stringify(['Python', 'SQL', 'Power BI', 'Tableau', 'Spark']),
        competencies: JSON.stringify(['Análise de dados', 'Visualização de dados', 'Pensamento analítico']),
        links: JSON.stringify([]),
        order: 1,
      },
    ];

    for (const subject of subjects) {
      await client.query(
        `INSERT INTO subjects (name, professor, year, description, content, projects, technologies, competencies, links, "order")
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          subject.name,
          subject.professor,
          subject.year,
          subject.description,
          subject.content,
          subject.projects,
          subject.technologies,
          subject.competencies,
          subject.links,
          subject.order,
        ]
      );
    }

    console.log('✅ Matérias de 2025 inseridas com sucesso!');

    // Inserir informações do portfólio
await client.query(
  `INSERT INTO "portfolioInfo" (
    "studentName",
    "studentEmail",
    "studentPhone",
    "studentPhoto",
    "aboutMe",
    "academicTrajectory",
    "professionalObjectives",
    "linkedinUrl",
    "githubUrl",
    "inspirationalQuote"
  )
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
  [
    'Seu Nome',
    'seu.email@example.com',
    '(11) 99999-9999',
    'https://via.placeholder.com/150',
    'Sou um estudante apaixonado por tecnologia e desenvolvimento de software...',
    'Iniciei meus estudos em tecnologia em 2024...',
    'Meu objetivo é trabalhar como desenvolvedor full-stack...',
    'https://linkedin.com/in/seu-perfil',
    'https://github.com/seu-usuario',
    'A tecnologia é o futuro, e o futuro é agora. Vamos construir algo incrível juntos! 🚀',
  ]
);




    console.log('✅ Informações do portfólio inseridas com sucesso!');
    await client.end();
    console.log('✅ Seed concluído com sucesso!');
  } catch (error) {
    console.error('❌ Erro durante seed:', error);
    await client.end();
    process.exit(1);
  }
}

seed();
