import styleContainer from '../common/styles/Container.module.scss';
import style from './Projects.module.scss';
import Project from './Project/Project';
import Title from '../common/components/Title/Title';
import weatherForecastImage from './../assets/image/weather.jpg';
import socialNetworkImage from './../assets/image/education.jpg';
import projects from '../projects/project.constants';
import bankingProject from '../assets/image/bankingProject.jpg'
import helthcareProject from '../assets/image/helthcareProject.jpg'
import internalProject from '../assets/image/internalProject.jpg'

const Projects = () => {
  const imagesMap = {
    'Banking Project': bankingProject,
    'Healthcare Project': helthcareProject,
    'Internal Company Project': internalProject,
    'Training Cards': socialNetworkImage,
    'Weather Forecast': weatherForecastImage
  };

  const projectsList = projects.map((el) => {
    const projectStyle = {
      backgroundImage: `url(${imagesMap[el.projectTitle] || el.image || ''})`,
    };

    return (
      <Project
        key={el.id}
        style={projectStyle}
        projectTitle={el.projectTitle}
        description={el.description}
        image={el.image}
        link={el.link}
        gitHub={el.gitHub}
      />
    );
  });

  return (
    <div id='projects' className={style.projectsBlock}>
      <div className={`${styleContainer.container} ${style.projectsContainer}`}>
        <Title titleH2={'My Projects'} titleH3={'Take A Look At'} />
        <div className={style.projects}>{projectsList}</div>
      </div>
    </div>
  );
};

export default Projects;
