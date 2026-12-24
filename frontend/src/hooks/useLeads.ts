import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useLeadImportExport } from './useLeadImportExport';
import { toast } from 'react-toastify';

export interface Lead {
    id: number;
    name: string;
    country_code: string;
    phone: string;
    status_name: string;
    created_by: number;
    created_by_name: string;
}

export interface Status {
    id: number;
    name: string;
}

export function useLeads() {
    const navigate = useNavigate();
    /** User Info */
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const isAdmin = user?.role === 'admin';
    /** Data States */
    const [leads, setLeads] = useState<Lead[]>([]);
    const [statuses, setStatuses] = useState<Status[]>([]);
    const [loading, setLoading] = useState(true);
    /**Pagination & Filters */
    const [page, setPage] = useState(1);
    const [perPage] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState('');
    const [statusId, setStatusId] = useState('');

    /**  Modal States */
    const [showAddModal, setShowAddModal] = useState(false);
    const [editLead, setEditLead] = useState<Lead | null>(null);
    const [deleteLeadId, setDeleteLeadId] = useState<number | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);

    /** Data Fetch */
    const fetchData = useCallback(() => {
        setLoading(true);
        const params = { page, per_page: perPage, search, status_id: statusId };
        Promise.all([
            api.get('/leads', { params }),
            api.get('/statuses'),
        ])
            .then(([leadsRes, statusRes]) => {
                setLeads(leadsRes.data.data);
                setTotalPages(leadsRes.data.pagination.total_pages);
                setStatuses(statusRes.data.data);
            }).catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, [page, perPage, search, statusId]);

    /** Initialize hooks */
    const { exportLeads } = useLeadImportExport();

    /** Update Lead LogiC */
    const updateLead = async (id: number, payload: any) => {
        try {
            const res = await api.put(`/leads/${id}`, payload);
            if (res.data.status) {
                toast.success('Lead updated successfully!');
                fetchData();
                return true;
            }
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to update lead');
        }
        return false;
    };

    /* Delete LEAD */
    const deleteLead = async (id: number) => {
        try {
            const res = await api.delete(`/leads/${id}`);
            if (res.data.status) {
                toast.success('Lead deleted successfully!');
                fetchData();
                return true;
            }
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to delete lead');
        }
        return false;
    };

    /** Delete LEAd */
    const handleConfirmDelete = async () => {
        if (!deleteLeadId) return;
        setIsDeleting(true);
        await deleteLead(deleteLeadId);
        setIsDeleting(false);
        setDeleteLeadId(null);
    };

    /** Search handler */
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        fetchData();
    };

    /** Clear filters */
    const clearFilters = () => {
        setSearch('');
        setStatusId('');
        setPage(1);
    };

    /** Auto-load When status change */
    useEffect(() => {
        fetchData();
    }, [fetchData]);

    /** Return Function and states */
    return {
        leads,
        statuses,
        loading,
        page,
        perPage,
        totalPages,
        search,
        statusId,
        showAddModal,
        editLead,
        deleteLeadId,
        isDeleting,
        showImportModal,
        user,
        isAdmin,
        /** Setters */
        setShowAddModal,
        setEditLead,
        setDeleteLeadId,
        setSearch,
        setStatusId,
        setPage,
        setShowImportModal,
        /** Functions */
        navigate,
        fetchData,
        handleConfirmDelete,
        handleSearch,
        clearFilters,
        exportLeads,
        updateLead,
        deleteLead
    };
}