const TransactionCard = ({ transaction }) => (
  <>
    <p>{transaction.date}</p>
    <p>{transaction.description}</p>
    <p style={{ color: transaction.amount < 0 ? '#dc2626' : '#16a34a' }}>
      ${transaction.amount.toFixed(2)}
    </p>
  </>
);

export default TransactionCard;
