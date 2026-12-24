// Shared schema settings: created/updated times, and `id` instead of `_id` in answers.
export const options = {
  timestamps: true,
  toJSON: {
    versionKey: false,
    transform: (_doc, result) => {
      result.id = String(result._id);
      delete result._id;
      return result;
    },
  },
};
