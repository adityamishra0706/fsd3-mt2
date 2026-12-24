function StatusBadge({ status }) {
  const getBadgeClass = () => {
    if (status === 'In Progress') return 'badge badge-progress';
    if (status === 'Resolved') return 'badge badge-resolved';
    return 'badge badge-pending';
  };

  return <span className={getBadgeClass()}>{status || 'Pending'}</span>;
}

export default StatusBadge;
