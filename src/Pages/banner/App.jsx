import { useState } from "react";
import Layout from "./Components/Layout";
import Sidebar from "./Components/Sidebar";
import Banner from "./Page/Banner";
import Modal from "./Components/Modal";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [banners, setBanners] = useState([]);
  const [editingBanner, setEditingBanner] = useState(null);

  function addBanner(banner) {
    setBanners((prev) => [{ id: Date.now(), ...banner }, ...prev]);
  }

  function updateBanner(updatedBanner) {
    setBanners((prev) =>
      prev.map((b) => (b.id === updatedBanner.id ? updatedBanner : b)),
    );
  }

  function openEditModal(banner) {
    setEditingBanner(banner);
    setIsOpen(true);
  }

  function handleCloseModal() {
    setIsOpen(false);
    setEditingBanner(null);
  }

  return (
    <Layout>
      {/* <Sidebar /> */}
      <Banner
        banners={banners}
        setBanners={setBanners}
        openModal={() => {
          setEditingBanner(null);
          setIsOpen(true);
        }}
        onEdit={openEditModal}
      />
      <Modal
        isOpen={isOpen}
        closeModal={handleCloseModal}
        onSave={addBanner}
        onUpdate={updateBanner}
        editingBanner={editingBanner}
      />
    </Layout>
  );
}
