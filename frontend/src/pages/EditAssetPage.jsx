import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';

import AssetForm from '../components/AssetForm.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { useAuthContext } from '../hooks/useAuthContext.js';
import { listenToAsset, updateAsset } from '../firebase/assets.js';

const formatForInput = (value) => {
  if (!value) return '';
  if (value.toDate) {
    return dayjs(value.toDate()).format('YYYY-MM-DD');
  }
  return dayjs(value).format('YYYY-MM-DD');
};

const EditAssetPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const unsubscribe = listenToAsset(id, (record) => {
      setAsset(record);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [id]);

  const handleUpdate = async (values) => {
    setSubmitting(true);
    try {
      await updateAsset({
        assetId: id,
        values,
        newFiles: values.files || [],
        user,
      });
      toast.success('Asset updated successfully!');
      navigate(`/assets/${id}`);
    } catch (error) {
      toast.error(error.message || 'Failed to update asset');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading asset..." />;
  }

  return (
    <div className="container-fluid px-2 px-md-3">
      <div className="row">
        <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
          <h2 style={{ fontSize: 'clamp(1.25rem, 4vw, 1.75rem)' }}>Edit Asset</h2>
          <AssetForm
            initialValues={{
              ...asset,
              dateAcquired: formatForInput(asset.dateAcquired),
            }}
            onSubmit={handleUpdate}
            submitLabel="Update Asset"
            isSubmitting={submitting}
          />
        </div>
      </div>
    </div>
  );
};

export default EditAssetPage;

