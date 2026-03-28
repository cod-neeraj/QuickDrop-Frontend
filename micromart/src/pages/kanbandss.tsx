
// import { useState } from 'react';
// import { ArrowLeft, Building2, FolderOpen, Users, Calendar, MoreVertical } from 'lucide-react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Avatar, AvatarFallback } from '@/components/ui/avatar';

// interface Department {
//   id: string;
//   name: string;
//   color: string;
//   projects: Project[];
//   memberCount: number;
// }

// interface Project {
//   id: string;
//   name: string;
//   description: string;
//   tasks: Task[];
//   deadline: string;
//   progress: number;
// }

// interface Task {
//   id: string;
//   title: string;
//   description: string;
//   status: 'todo' | 'in-progress' | 'in-review' | 'blocked' | 'done';
//   assignee: string;
//   priority: 'low' | 'medium' | 'high';
//   dueDate: string;
// }

// const mockDepartments: Department[] = [
//   {
//     id: '1',
//     name: 'Engineering',
//     color: 'from-purple-500 to-indigo-600',
//     memberCount: 12,
//     projects: [
//       {
//         id: '1',
//         name: 'Mobile App Redesign',
//         description: 'Complete redesign of the mobile application with new UX flows',
//         deadline: '2024-08-15',
//         progress: 65,
//         tasks: [
//           {
//             id: '1',
//             title: 'User Research Analysis',
//             description: 'Analyze user feedback and create personas',
//             status: 'done',
//             assignee: 'JD',
//             priority: 'high',
//             dueDate: '2024-07-20'
//           },
//           {
//             id: '2',
//             title: 'Wireframe Creation',
//             description: 'Create wireframes for key user flows',
//             status: 'in-progress',
//             assignee: 'SM',
//             priority: 'high',
//             dueDate: '2024-07-25'
//           },
//           {
//             id: '3',
//             title: 'API Integration',
//             description: 'Integrate new APIs for enhanced functionality',
//             status: 'todo',
//             assignee: 'RK',
//             priority: 'medium',
//             dueDate: '2024-08-01'
//           },
//           {
//             id: '4',
//             title: 'Testing & QA',
//             description: 'Comprehensive testing of new features',
//             status: 'blocked',
//             assignee: 'LM',
//             priority: 'high',
//             dueDate: '2024-08-10'
//           },
//           {
//             id: '5',
//             title: 'Performance Optimization',
//             description: 'Optimize app performance and loading times',
//             status: 'in-review',
//             assignee: 'AK',
//             priority: 'medium',
//             dueDate: '2024-08-05'
//           }
//         ]
//       },
//       {
//         id: '2',
//         name: 'Backend Infrastructure',
//         description: 'Scaling backend systems for increased load',
//         deadline: '2024-09-01',
//         progress: 30,
//         tasks: []
//       }
//     ]
//   },
//   {
//     id: '2',
//     name: 'Marketing',
//     color: 'from-pink-500 to-rose-600',
//     memberCount: 8,
//     projects: [
//       {
//         id: '3',
//         name: 'Q3 Campaign Launch',
//         description: 'Launch marketing campaign for new product line',
//         deadline: '2024-07-30',
//         progress: 80,
//         tasks: []
//       }
//     ]
//   },
//   {
//     id: '3',
//     name: 'Design',
//     color: 'from-emerald-500 to-teal-600',
//     memberCount: 6,
//     projects: [
//       {
//         id: '4',
//         name: 'Brand Refresh',
//         description: 'Complete brand identity refresh including logo and guidelines',
//         deadline: '2024-08-20',
//         progress: 45,
//         tasks: []
//       }
//     ]
//   },
//   {
//     id: '4',
//     name: 'Sales',
//     color: 'from-orange-500 to-red-600',
//     memberCount: 10,
//     projects: [
//       {
//         id: '5',
//         name: 'CRM Integration',
//         description: 'Integrate new CRM system with existing workflows',
//         deadline: '2024-09-15',
//         progress: 20,
//         tasks: []
//       }
//     ]
//   }
// ];

// const statusColumns = [
//   { id: 'todo', title: 'To Do', color: 'bg-slate-100' },
//   { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100' },
//   { id: 'in-review', title: 'In Review', color: 'bg-yellow-100' },
//   { id: 'blocked', title: 'Blocked', color: 'bg-red-100' },
//   { id: 'done', title: 'Done', color: 'bg-green-100' }
// ];

// const getPriorityColor = (priority: string) => {
//   switch (priority) {
//     case 'high': return 'bg-red-500';
//     case 'medium': return 'bg-yellow-500';
//     case 'low': return 'bg-green-500';
//     default: return 'bg-gray-500';
//   }
// };

// const Index = () => {
//   const [currentView, setCurrentView] = useState<'departments' | 'projects' | 'tasks'>('departments');
//   const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
//   const [selectedProject, setSelectedProject] = useState<Project | null>(null);

//   const handleDepartmentClick = (department: Department) => {
//     setSelectedDepartment(department);
//     setCurrentView('projects');
//   };

//   const handleProjectClick = (project: Project) => {
//     setSelectedProject(project);
//     setCurrentView('tasks');
//   };

//   const handleBack = () => {
//     if (currentView === 'tasks') {
//       setCurrentView('projects');
//       setSelectedProject(null);
//     } else if (currentView === 'projects') {
//       setCurrentView('departments');
//       setSelectedDepartment(null);
//     }
//   };

//   return (
//     <div className="min-h-screen p-6 bg-gradient-to-br from-background via-muted/30 to-background">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-8">
//           <div className="flex items-center space-x-4">
//             {currentView !== 'departments' && (
//               <Button 
//                 variant="ghost" 
//                 size="icon" 
//                 onClick={handleBack}
//                 className="cosmic-glow pulse-ring"
//               >
//                 <ArrowLeft className="h-5 w-5" />
//               </Button>
//             )}
//             <div>
//               <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-indigo-600 bg-clip-text text-transparent">
//                 Cosmic Kanban
//               </h1>
//               <p className="text-muted-foreground mt-1">
//                 {currentView === 'departments' && 'Select a department to view projects'}
//                 {currentView === 'projects' && `${selectedDepartment?.name} Projects`}
//                 {currentView === 'tasks' && `${selectedProject?.name} Tasks`}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Departments View */}
//         {currentView === 'departments' && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {mockDepartments.map((department) => (
//               <Card 
//                 key={department.id} 
//                 className="cosmic-card hover:cosmic-glow transition-all duration-300 cursor-pointer transform hover:scale-105"
//                 onClick={() => handleDepartmentClick(department)}
//               >
//                 <CardHeader className="pb-3">
//                   <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${department.color} flex items-center justify-center mb-3`}>
//                     <Building2 className="h-6 w-6 text-white" />
//                   </div>
//                   <CardTitle className="text-xl">{department.name}</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="flex items-center justify-between text-sm text-muted-foreground">
//                     <div className="flex items-center space-x-1">
//                       <Users className="h-4 w-4" />
//                       <span>{department.memberCount} members</span>
//                     </div>
//                     <div className="flex items-center space-x-1">
//                       <FolderOpen className="h-4 w-4" />
//                       <span>{department.projects.length} projects</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         )}

//         {/* Projects View */}
//         {currentView === 'projects' && selectedDepartment && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {selectedDepartment.projects.map((project) => (
//               <Card 
//                 key={project.id} 
//                 className="cosmic-card hover:cosmic-glow transition-all duration-300 cursor-pointer transform hover:scale-105"
//                 onClick={() => handleProjectClick(project)}
//               >
//                 <CardHeader>
//                   <CardTitle className="text-xl">{project.name}</CardTitle>
//                   <p className="text-muted-foreground text-sm">{project.description}</p>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="space-y-4">
//                     <div>
//                       <div className="flex justify-between text-sm mb-2">
//                         <span>Progress</span>
//                         <span>{project.progress}%</span>
//                       </div>
//                       <div className="w-full bg-muted rounded-full h-2">
//                         <div 
//                           className="bg-gradient-to-r from-primary to-indigo-600 h-2 rounded-full transition-all duration-300" 
//                           style={{ width: `${project.progress}%` }}
//                         />
//                       </div>
//                     </div>
//                     <div className="flex items-center justify-between text-sm text-muted-foreground">
//                       <div className="flex items-center space-x-1">
//                         <Calendar className="h-4 w-4" />
//                         <span>{project.deadline}</span>
//                       </div>
//                       <Badge variant="outline">{project.tasks.length} tasks</Badge>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         )}

//         {/* Tasks View (Kanban Board) */}
//         {currentView === 'tasks' && selectedProject && (
//           <div className="flex space-x-6 overflow-x-auto pb-6">
//             {statusColumns.map((column) => {
//               const columnTasks = selectedProject.tasks.filter(task => task.status === column.id);
              
//               return (
//                 <div key={column.id} className="flex-shrink-0 w-80">
//                   <div className={`${column.color} rounded-lg p-4 mb-4`}>
//                     <div className="flex items-center justify-between">
//                       <h3 className="font-semibold text-gray-800">{column.title}</h3>
//                       <Badge variant="secondary">{columnTasks.length}</Badge>
//                     </div>
//                   </div>
                  
//                   <div className="space-y-4 min-h-[500px]">
//                     {columnTasks.map((task) => (
//                       <Card key={task.id} className="cosmic-card hover:cosmic-glow transition-all duration-200">
//                         <CardContent className="p-4">
//                           <div className="flex items-start justify-between mb-3">
//                             <h4 className="font-medium text-sm">{task.title}</h4>
//                             <Button variant="ghost" size="icon" className="h-6 w-6">
//                               <MoreVertical className="h-3 w-3" />
//                             </Button>
//                           </div>
                          
//                           <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
//                             {task.description}
//                           </p>
                          
//                           <div className="flex items-center justify-between">
//                             <div className="flex items-center space-x-2">
//                               <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
//                               <span className="text-xs text-muted-foreground capitalize">{task.priority}</span>
//                             </div>
                            
//                             <Avatar className="h-6 w-6">
//                               <AvatarFallback className="text-xs">{task.assignee}</AvatarFallback>
//                             </Avatar>
//                           </div>
                          
//                           <div className="mt-3 pt-3 border-t border-border">
//                             <div className="flex items-center space-x-1 text-xs text-muted-foreground">
//                               <Calendar className="h-3 w-3" />
//                               <span>{task.dueDate}</span>
//                             </div>
//                           </div>
//                         </CardContent>
//                       </Card>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Index;


import { useState } from 'react';
import { ArrowLeft, Building2, FolderOpen, Users, Calendar, MoreVertical } from 'lucide-react';

interface Department {
  id: string;
  name: string;
  color: string;
  projects: Project[];
  memberCount: number;
}

interface Project {
  id: string;
  name: string;
  description: string;
  tasks: Task[];
  deadline: string;
  progress: number;
}

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'in-review' | 'blocked' | 'done';
  assignee: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}

const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Engineering',
    color: 'from-purple-500 to-indigo-600',
    memberCount: 12,
    projects: [
      {
        id: '1',
        name: 'Mobile App Redesign',
        description: 'Complete redesign of the mobile application with new UX flows',
        deadline: '2024-08-15',
        progress: 65,
        tasks: [
          {
            id: '1',
            title: 'User Research Analysis',
            description: 'Analyze user feedback and create personas',
            status: 'done',
            assignee: 'JD',
            priority: 'high',
            dueDate: '2024-07-20'
          },
          {
            id: '2',
            title: 'Wireframe Creation',
            description: 'Create wireframes for key user flows',
            status: 'in-progress',
            assignee: 'SM',
            priority: 'high',
            dueDate: '2024-07-25'
          },
          {
            id: '3',
            title: 'API Integration',
            description: 'Integrate new APIs for enhanced functionality',
            status: 'todo',
            assignee: 'RK',
            priority: 'medium',
            dueDate: '2024-08-01'
          },
          {
            id: '4',
            title: 'Testing & QA',
            description: 'Comprehensive testing of new features',
            status: 'blocked',
            assignee: 'LM',
            priority: 'high',
            dueDate: '2024-08-10'
          },
          {
            id: '5',
            title: 'Performance Optimization',
            description: 'Optimize app performance and loading times',
            status: 'in-review',
            assignee: 'AK',
            priority: 'medium',
            dueDate: '2024-08-05'
          }
        ]
      },
      {
        id: '2',
        name: 'Backend Infrastructure',
        description: 'Scaling backend systems for increased load',
        deadline: '2024-09-01',
        progress: 30,
        tasks: []
      }
    ]
  },
  {
    id: '2',
    name: 'Marketing',
    color: 'from-pink-500 to-rose-600',
    memberCount: 8,
    projects: [
      {
        id: '3',
        name: 'Q3 Campaign Launch',
        description: 'Launch marketing campaign for new product line',
        deadline: '2024-07-30',
        progress: 80,
        tasks: []
      }
    ]
  },
  {
    id: '3',
    name: 'Design',
    color: 'from-emerald-500 to-teal-600',
    memberCount: 6,
    projects: [
      {
        id: '4',
        name: 'Brand Refresh',
        description: 'Complete brand identity refresh including logo and guidelines',
        deadline: '2024-08-20',
        progress: 45,
        tasks: []
      }
    ]
  },
  {
    id: '4',
    name: 'Sales',
    color: 'from-orange-500 to-red-600',
    memberCount: 10,
    projects: [
      {
        id: '5',
        name: 'CRM Integration',
        description: 'Integrate new CRM system with existing workflows',
        deadline: '2024-09-15',
        progress: 20,
        tasks: []
      }
    ]
  }
];

const statusColumns = [
  { id: 'todo', title: 'To Do', color: 'bg-slate-100' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'in-review', title: 'In Review', color: 'bg-yellow-100' },
  { id: 'blocked', title: 'Blocked', color: 'bg-red-100' },
  { id: 'done', title: 'Done', color: 'bg-green-100' }
];
const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-500';
    case 'medium': return 'bg-yellow-500';
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

const Index = () => {
  const [currentView, setCurrentView] = useState<'departments' | 'projects' | 'tasks'>('departments');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleDepartmentClick = (department: Department) => {
    setSelectedDepartment(department);
    setCurrentView('projects');
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentView('tasks');
  };

  const handleBack = () => {
    if (currentView === 'tasks') {
      setCurrentView('projects');
      setSelectedProject(null);
    } else if (currentView === 'projects') {
      setCurrentView('departments');
      setSelectedDepartment(null);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            {currentView !== 'departments' && (
              <button
                onClick={handleBack}
                className="p-2 rounded-full hover:bg-white/10 transition"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-indigo-600 bg-clip-text text-transparent">
                Cosmic Kanban
              </h1>
              <p className="text-gray-400 mt-1">
                {currentView === 'departments' && 'Select a department to view projects'}
                {currentView === 'projects' && `${selectedDepartment?.name} Projects`}
                {currentView === 'tasks' && `${selectedProject?.name} Tasks`}
              </p>
            </div>
          </div>
        </div>

        {/* Departments View */}
        {currentView === 'departments' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockDepartments.map((department) => (
              <div
                key={department.id}
                className="p-5 rounded-lg shadow-md bg-gray-800 cursor-pointer hover:scale-105 transition transform"
                onClick={() => handleDepartmentClick(department)}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${department.color} flex items-center justify-center mb-3`}>
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{department.name}</h3>
                <div className="flex justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{department.memberCount} members</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FolderOpen className="h-4 w-4" />
                    <span>{department.projects.length} projects</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects View */}
        {currentView === 'projects' && selectedDepartment && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedDepartment.projects.map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-lg shadow-md bg-gray-800 cursor-pointer hover:scale-105 transition transform"
                onClick={() => handleProjectClick(project)}
              >
                <h3 className="text-xl font-semibold">{project.name}</h3>
                <p className="text-sm text-gray-400 mt-1 mb-4">{project.description}</p>
                <div className="text-sm text-gray-300 mb-1 flex justify-between">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-600 h-2 rounded-full">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-gray-400 mt-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{project.deadline}</span>
                  </div>
                  <span className="px-2 py-0.5 border border-gray-500 rounded-full text-xs">
                    {project.tasks.length} tasks
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tasks View (Kanban Board) */}
        {currentView === 'tasks' && selectedProject && (
          <div className="flex space-x-6 overflow-x-auto pb-6">
            {statusColumns.map((column) => {
              const columnTasks = selectedProject.tasks.filter(task => task.status === column.id);

              return (
                <div key={column.id} className="flex-shrink-0 w-80">
                  <div className={`${column.color} rounded-lg p-4 mb-4`}>
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-gray-800">{column.title}</h3>
                      <span className="px-2 py-0.5 bg-white text-xs text-black rounded-full">{columnTasks.length}</span>
                    </div>
                  </div>

                  <div className="space-y-4 min-h-[500px]">
                    {columnTasks.map((task) => (
                      <div key={task.id} className="bg-gray-800 rounded-lg p-4 shadow-md">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-sm">{task.title}</h4>
                          <button className="p-1 hover:bg-gray-700 rounded">
                            <MoreVertical className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-400 mb-2 line-clamp-2">{task.description}</p>

                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} />
                            <span className="capitalize">{task.priority}</span>
                          </div>
                          <div className="bg-gray-600 text-xs w-6 h-6 rounded-full flex items-center justify-center">
                            {task.assignee}
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-gray-600 text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{task.dueDate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
