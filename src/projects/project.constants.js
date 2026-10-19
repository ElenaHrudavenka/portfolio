import { v1 } from 'uuid';

const BankingProjectDescription =
    'A banking project enabling users to efficiently interact with the banking system, access their personal account, manage transactions, view card information, and monitor financial activity through an intuitive interface';
const HealthcareProjectDescription =
    'The project was a healthcare platform that connected patients, clinicians, and medical facilities within a unified digital system, providing tools for appointment scheduling, medical history management, facility administration, and patient portal services to streamline clinical workflows'
const InternalCompanyProjectDescription =
    'Gained hands-on experience with Angular, NgRx, and Nx in an internal company project as preparation for an upcoming commercial project'
const WeatherForecastDescription =
    'This application provides weather forecasts for any location. Users can enter a city name or allow automatic location detection. The app shows key weather indicators such as temperature, wind speed and direction, precipitation, pressure, UV index, and sunrise and sunset times. Authorized users can view detailed daily forecasts and track weather changes. The application has a clean and intuitive interface, making it easy to get weather information quickly. This project is a SPA built using React/Redux with TypeScript and Axios. Unfortunately, since December 2025, it is no longer possible to use the free subscription to access data from the server.';
const TrainingCardsDescription =
    'This application serves for education purposes. It uses training cards as educational material. It has the next functionality: registration, password recovery, profile information changing, card decks sorting and filtering. Also it allows to rate learning progress. Authorized user has the ability to add, edit, remove personal decks and cards, view decks and cards of other users.  During this project development I gained experience in team work. This project is a SPA created using Rect/Redux and TypeScript.';
const projects = [
    {
        id: v1(),
        image: '',
        projectTitle: 'Banking Project',
        description: BankingProjectDescription,
        link: '',
        gitHub: 'Next.js, TypeScript, RTK Query, Storybook, Material UI, next-intl, REST API, Jest, React Testing Library, HTML5, CSS3, Git, Jira, Agile (Scrum), Claude Code',
    },
    {
        id: v1(),
        image: '',
        projectTitle: 'Healthcare Project',
        description: HealthcareProjectDescription,
        link: '',
        gitHub: 'React, TypeScript, Zustand, React Router, React Hook Form, Axios, Tailwind CSS, i18next, REST API, Jest, React Testing Library, Storybook, Git',
    },
    {
        id: v1(),
        image: '',
        projectTitle: 'Internal Company Project',
        description: InternalCompanyProjectDescription,
        link: '',
        gitHub: 'Angular, Angular Router, Angular Forms, NgRx, Nx monorepo, Jest, Playwright, ESLint, Prettier, Husky, lint-staged',
    },
    {
        id: v1(),
        image: '',
        projectTitle: 'Weather Forecast',
        description: WeatherForecastDescription,
        link: ' https://github.com/ElenaHrudavenka/weather-forecast-app.git',
        gitHub: ' https://github.com/ElenaHrudavenka/weather-forecast-app.git',
    },
    {
        id: v1(),
        image: '',
        projectTitle: 'Training Cards',
        description: TrainingCardsDescription,
        link: 'https://github.com/pv18/project-cards-front.git',
        gitHub: 'https://github.com/pv18/project-cards-front.git',
    },
];

export default projects;
