import React from 'react';
import Header from './Header';
import Content from './Content';

const TaskLogging: React.FC = () => {
  return (
    <div className="notificationsFrame">
      <div className="panel">
        {/* La cabecera (título y buscador) está ahora en el componente Header */}
        <Header />
        {/* La lista de tareas está ahora en el componente Content */}
        <Content />
      </div>
    </div>
  );
};

export default TaskLogging;
