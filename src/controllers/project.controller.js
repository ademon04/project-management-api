// controllers/project.controller.js
const projectService = require('../services/project.service');


const createProject = async (req, res) => {
    try {
        const projectData = req.body;
        
        const newProject = await projectService.createProject(projectData);
        
        res.status(201).json({
            success: true,
            message: 'Project created successfully',
            data: newProject
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// controllers/project.controller.js - REEMPLAZA getProjects

const getProjects = async (req, res) => {
    try {
        const { status, search, sort } = req.query;
        
        const filters = {};
        if (status) filters.status = status;
        if (search) filters.search = search;
        
        let sortOptions = {};
        if (sort) {
            const sortField = sort.startsWith('-') ? sort.substring(1) : sort;
            const sortOrder = sort.startsWith('-') ? -1 : 1;
            
            if (['createdAt', 'startDate'].includes(sortField)) {
                sortOptions[sortField] = sortOrder;
            }
        } else {
            sortOptions = { createdAt: -1 };
        }
        
        const projects = await projectService.getAllProjects(filters, sortOptions);
        
        res.status(200).json({
            success: true,
            count: projects.length,
            filters: { status, search, sort },  
            data: projects
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;
        const project = await projectService.getProjectById(id);
        
        if (!project) {
            return res.status(404).json({ message: 'Not found' });
        }
        
        res.json({ success: true, data: project });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};


const updateProjectStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required'
            });
        }
        
        const updatedProject = await projectService.updateProjectStatus(id, status);
        
        res.json({
            success: true,
            message: 'Project status updated successfully',
            data: updatedProject
        });
        
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;
        
        const deletedProject = await projectService.deleteProject(id);
        
        res.json({
            success: true,
            message: 'Project deleted successfully',
            data: deletedProject
        });
        
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProjectStatus,
    deleteProject

};
