import { Component } from 'react';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedFilter: 'All'
    };
  }

//Получаем уникальные категории из проектов
  getFilters = () => {
    const { projects } = this.props;
    const categories = projects.map(project => project.category);
    const uniqueCategories = ['All', ...new Set(categories)];
    return uniqueCategories;
  };

//Обработчик смены фильтра
  handleSelectFilter = (filter) => {
    this.setState({ selectedFilter: filter });
  };

// Фильтрация проектов
  getFilteredProjects = () => {
    const { projects } = this.props;
    const { selectedFilter } = this.state;
    
    if (selectedFilter === 'All') {
      return projects;
    }
    
    return projects.filter(project => project.category === selectedFilter);
  };

  render() {
    const { selectedFilter } = this.state;
    const filters = this.getFilters();
    const filteredProjects = this.getFilteredProjects();

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={selectedFilter}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;