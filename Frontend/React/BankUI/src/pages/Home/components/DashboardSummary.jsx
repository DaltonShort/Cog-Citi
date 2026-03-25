const DashboardSummary = ({ totalBalance, accountsCount, transactionsCount }) => (
  <div className="card-list">
    <div className="card">
      <h3>Total Balance</h3>
      <p>${totalBalance.toFixed(2)}</p>
    </div>
    <div className="card">
      <h3>Accounts</h3>
      <p>{accountsCount}</p>
    </div>
    <div className="card">
      <h3>Transactions</h3>
      <p>{transactionsCount}</p>
    </div>
  </div>
);

export default DashboardSummary;
