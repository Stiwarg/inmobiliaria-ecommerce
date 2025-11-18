export const FormActions = () => {
  return (
    <section className="border-t border-gray-200 pt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-1">Account Settings</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Delete Account
          </h3>
          <div className="bg-red-500/10 p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-red-500 mt-1">
                Warning
              </span>
              <div>
                <p className="font-medium text-red-600">Warning</p>
                <p className="text-sm text-red-700">
                  Once you delete your account, there is no going back. Please
                  be certain.
                </p>
              </div>
            </div>

            <button
              className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors flex-shrink-0"
              type="button"
            >
              Delete My Account
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button className="bg-primary text-white px-4 py-3 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer flex items-center shadow-sm">
          Save Changes
        </button>
      </div>
    </section>
  );
};
