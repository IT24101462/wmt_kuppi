import { deleteItem } from "../api";

export default function ItemList({ items, onRefresh }) {
  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      onRefresh();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div>
      <h2>Items</h2>
      {/* Array එකක්ද කියලා පරීක්ෂා කිරීමෙන් error එක නැති වේ */}
      {Array.isArray(items) && items.length > 0 ? (
        items.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              marginBottom: "1rem",
              borderRadius: "8px",
            }}
          >
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>
              <strong>Price: ${item.price}</strong>
            </p>
            <button
              onClick={() => handleDelete(item._id)}
              style={{
                backgroundColor: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))
      ) : (
        <p>No items found.</p>
      )}
    </div>
  );
}
