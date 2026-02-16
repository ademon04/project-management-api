// services/project.service.js
const Project = require('../models/project.model');

const createProject = async (projectData) => {
    try {
        // Crear nuevo proyecto con los datos
        const newProject = new Project(projectData);
        
        // Guardar en MongoDB
        const savedProject = await newProject.save();
        
        return savedProject;
    } catch (error) {
        throw error;
    }
};


const getAllProjects = async (filters = {}, sortOptions = {}) => {
    try {
        let query = { deletedAt: null };
        
        if (filters.status) {
            const validStatus = ['active', 'on_hold', 'completed'];
            if (validStatus.includes(filters.status)) {
                query.status = filters.status;
            }
        }
        
        if (filters.search) {
            query.$or = [
                { name: { $regex: filters.search, $options: 'i' } },  
                { clientName: { $regex: filters.search, $options: 'i' } }
            ];
        }
        
        const projects = await Project.find(query).sort(sortOptions);
        
        return projects;
        
    } catch (error) {
        throw error;
    }
};
const getProjectById = async (id) => {
    try {
        const project = await Project.findById(id);
        return project;
    } catch (error) {
        throw error;
    }
};


const updateProjectStatus = async (projectId, newStatus) => {
    try {
        const project = await Project.findOne({ 
            _id: projectId, 
            deletedAt: null 
        });
        
        if (!project) {
            throw new Error('Project not found');
        }
        
        const validTransitions = {
            'active': ['on_hold', 'completed'],
            'on_hold': ['active', 'completed'],
            'completed': []
        };
        
        const currentStatus = project.status;
        
        if (!validTransitions[currentStatus].includes(newStatus)) {
            throw new Error(`Cannot transition from ${currentStatus} to ${newStatus}`);
        }
        
        project.status = newStatus;
        const updatedProject = await project.save();
        
        return updatedProject;
        
    } catch (error) {
        throw error;
    }
};

const deleteProject = async (projectId) => {
    try {
        const project = await Project.findOne({ 
            _id: projectId, 
            deletedAt: null  
        });
        
        if (!project) {
            throw new Error('Project not found or already deleted');
        }
        
        project.deletedAt = new Date();
        
        const deletedProject = await project.save();
        
        return deletedProject;
        
    } catch (error) {
        throw error;
    }
};
module.exports = {
    createProject,
    getAllProjects,
    getProjectById,
    updateProjectStatus, 
    deleteProject
};