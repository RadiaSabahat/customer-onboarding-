import { useCallback, useState } from 'react'
import {
  activateRequest,
  deleteRequest,
  getPendingRequests,
} from '../../services/registration/registrationStore.js'

export default function AdminPermissionsPage() {
  const [requests, setRequests] = useState(() => getPendingRequests())
  const [message, setMessage] = useState('')

  const refresh = useCallback(() => {
    setRequests(getPendingRequests())
  }, [])

  function handleActivate(id) {
    activateRequest(id)
    setMessage('Customer activated. They can now sign in as Customer Admin.')
    refresh()
  }

  function handleDelete(id, orgName) {
    if (!window.confirm(`Delete registration request for ${orgName}?`)) return
    deleteRequest(id)
    setMessage('Request deleted.')
    refresh()
  }

  return (
    <div className="portal-panel">
      <h1>Permissions</h1>
      <p className="text-muted">
        Customer registration requests awaiting approval. Passwords are never shown here.
      </p>
      {message ? <p className="field-success">{message}</p> : null}

      {requests.length === 0 ? (
        <p className="text-muted">No pending requests.</p>
      ) : (
        <div className="permissions-table-wrap">
          <table className="permissions-table">
            <thead>
              <tr>
                <th>Organization</th>
                <th>Administrator</th>
                <th>Industry</th>
                <th>Country</th>
                <th>Activation</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id}>
                  <td>{req.organization?.name}</td>
                  <td>{req.administrator?.email}</td>
                  <td>{req.organization?.industry}</td>
                  <td>{req.organization?.country}</td>
                  <td>
                    <code>{req.activation?.code}</code>
                  </td>
                  <td>{new Date(req.submittedAt).toLocaleString()}</td>
                  <td className="permissions-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => handleActivate(req.id)}
                    >
                      Activate
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleDelete(req.id, req.organization?.name)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}