import { useEffect, useRef, useState } from 'react';
import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { api, getApiErrorMessage } from '../../utils/apiClient.js';
import { useToast } from '../../context/ToastContext.jsx';

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function DataTable({ endpoint, columns, token, onUnauthorized }) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const lastHandledError = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 350);
    return () => clearTimeout(timeout);
  }, [searchInput]);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['admin', endpoint, search, page],
    queryFn: async () => {
      const response = await api.get(endpoint, {
        params: { search, page, limit: 10 },
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    },
    enabled: Boolean(token),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (!isError || error === lastHandledError.current) return;
    lastHandledError.current = error;

    const status = error?.response?.status;
    if (status === 401 || status === 403) {
      onUnauthorized();
      return;
    }
    toast.error(getApiErrorMessage(error, 'Failed to load data.'));
  }, [isError, error, onUnauthorized, toast]);

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`${endpoint}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    onSuccess: () => {
      toast.success('Record deleted.');
      queryClient.invalidateQueries({ queryKey: ['admin', endpoint] });
    },
    onError: (deleteError) => {
      if (deleteError?.response?.status === 401 || deleteError?.response?.status === 403) {
        onUnauthorized();
        return;
      }
      toast.error(getApiErrorMessage(deleteError, 'Failed to delete record.'));
    },
  });

  const handleDelete = (item) => {
    const label = item.name ? `"${item.name}"` : 'this record';
    if (window.confirm(`Delete ${label}? This cannot be undone.`)) {
      deleteMutation.mutate(item.id);
    }
  };

  const items = data?.items || [];
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;

  return (
    <div className="admin-table-card">
      <div className="admin-toolbar">
        <input
          type="search"
          placeholder="Search..."
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          className="admin-search"
        />
        <span className="admin-total">{total} total</span>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={columns.length + 1} className="admin-table-empty">Loading...</td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="admin-table-empty">No records found.</td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id}>
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.key === 'createdAt' ? (
                        formatDate(item.createdAt)
                      ) : column.key === 'resumeUrl' ? (
                        item.resumeUrl ? (
                          <a href={item.resumeUrl} target="_blank" rel="noreferrer" className="admin-resume-link">
                            View Resume
                          </a>
                        ) : '-'
                      ) : (
                        item[column.key] || '-'
                      )}
                    </td>
                  ))}
                  <td>
                    <button
                      type="button"
                      className="admin-delete-btn"
                      onClick={() => handleDelete(item)}
                      disabled={deleteMutation.isPending && deleteMutation.variables === item.id}
                    >
                      {deleteMutation.isPending && deleteMutation.variables === item.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="admin-pagination">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          disabled={page <= 1}
        >
          Previous
        </button>
        <span>Page {page} of {totalPages}</span>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}
