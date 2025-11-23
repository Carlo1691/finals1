import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { ASSET_TYPES, DEPARTMENTS, PROPERTY_STATUSES } from '../utils/constants.js';

const defaultFormValues = {
  name: '',
  type: '',
  department: '',
  status: 'Available',
  description: '',
  location: '',
  quantity: 1,
  dateAcquired: '',
  serialNumber: '',
  value: '',
  remarks: '',
};

const AssetForm = ({
  initialValues = defaultFormValues,
  onSubmit,
  submitLabel = 'Save Asset',
  isSubmitting = false,
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initialValues,
  });

  const submitHandler = handleSubmit((data) =>
    onSubmit({
      ...data,
      quantity: Number(data.quantity),
      value: Number(data.value),
      files: selectedFiles,
    }),
  );

  return (
    <form onSubmit={submitHandler}>
      <div className="alert alert-info mb-3">
        <strong>
          <i className="bi bi-info-circle" /> Paalala:
        </strong>
        <ul className="mb-0 ms-4 list-disc">
          <li>
            <strong>Asset ID:</strong> Awtomatikong iko-compute pagkatapos ma-save. Hindi na kailangang
            mag-input.
          </li>
          <li>Bawat asset ay may natatanging QR code para sa tracking at auditing.</li>
          <li>
            Kung higit sa 1 ang quantity, ang system ay magtatala ng hiwalay na movement history per item.
          </li>
        </ul>
      </div>

      <hr className="my-4" />

      <div className="row">
        <div className="col-md-12 mb-3">
          <label className="form-label">Asset Name</label>
          <input
            className="form-control"
            {...register('name', { required: 'Asset name is required' })}
          />
          {errors.name && <span className="text-danger text-sm">{errors.name.message}</span>}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Asset Type</label>
          <select className="form-select" {...register('type')}>
            <option value="">Select Type</option>
            {ASSET_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Status</label>
          <select className="form-select" {...register('status')}>
            {PROPERTY_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Department</label>
          <select className="form-select" {...register('department', { required: true })}>
            <option value="">Select Department</option>
            {DEPARTMENTS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Location / Room</label>
          <input className="form-control" {...register('location', { required: true })} />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea className="form-control" rows="3" {...register('description')} />
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <label className="form-label">Quantity</label>
          <input
            type="number"
            min={1}
            className="form-control"
            {...register('quantity', { valueAsNumber: true, min: 1 })}
          />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Date Acquired</label>
          <input type="date" className="form-control" {...register('dateAcquired')} />
        </div>
        <div className="col-md-4 mb-3">
          <label className="form-label">Serial Number</label>
          <input className="form-control" {...register('serialNumber')} />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Asset Value (₱)</label>
          <input type="number" step="0.01" className="form-control" {...register('value')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Upload Photos</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            multiple
            onChange={(event) => setSelectedFiles(Array.from(event.target.files))}
          />
          <small className="text-muted">
            Stored securely in Firebase Storage. Max 10 photos per asset.
          </small>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Remarks</label>
        <textarea className="form-control" rows="3" {...register('remarks')} />
      </div>

      <div className="d-flex justify-content-between">
        <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default AssetForm;

