import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import AssetForm from '../components/AssetForm.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { createAsset } from '../firebase/assets.js';

const CreateAssetPage = () => {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (values) => {
    setSubmitting(true);
    try {
      await createAsset({
        values,
        files: values.files,
        user,
      });
      toast.success('Asset created successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.message || 'Failed to create asset');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="row">
        <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
          <h2 style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)' }}>Add New Property</h2>
          <AssetForm onSubmit={handleCreate} submitLabel="Create Property" isSubmitting={submitting} />
        </div>
      </div>
    </div>
  );
};

export default CreateAssetPage;

