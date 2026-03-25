const AccountStatus = ({ status }) => (
  <span className={`status-badge ${status === 'active' ? 'active' : 'closed'}`}>
    {status}
  </span>
);

const AccountCard = ({ account }) => (
  <>
    <p>Type: {account.type}</p>
    <p>Balance: ${account.balance.toFixed(2)}</p>
    <AccountStatus status={account.status} />
  </>
);

export default AccountCard;
