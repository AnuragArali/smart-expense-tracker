import { useMemo } from "react";
import {
  CheckCheck,
  Trash2,
  Bell,
} from "lucide-react";

import {
  markAsRead,
  markAllRead,
  deleteNotification,
  deleteAllNotifications,
} from "../services/notificationAPI";

function NotificationDropdown({
  notifications,
  refresh,
}) {
  const unreadCount = notifications.filter(
    (n) => !n.isRead
  ).length;

  const getTimeAgo = (date) => {
    const seconds = Math.floor(
      (Date.now() - new Date(date)) / 1000
    );

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);

    if (minutes < 60)
      return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24)
      return `${hours} hr ago`;

    const days = Math.floor(hours / 24);

    if (days < 30)
      return `${days} day ago`;

    const months = Math.floor(days / 30);

    if (months < 12)
      return `${months} month ago`;

    return `${Math.floor(months / 12)} year ago`;
  };

  const handleRead = async (id) => {
    try {
      await markAsRead(id);
      await refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReadAll = async () => {
    try {
      await markAllRead();
      await refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNotification(id);
      await refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAll = async () => {
    if (
      !window.confirm(
        "Delete all notifications?"
      )
    )
      return;

    try {
      await deleteAllNotifications();
      await refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const sortedNotifications = useMemo(
    () =>
      [...notifications].sort(
        (a, b) =>
          Number(a.isRead) -
          Number(b.isRead)
      ),
    [notifications]
  );

  return (
    <div className="absolute right-0 mt-4 w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50">

      {/* Header */}

      <div className="flex justify-between items-center p-5 border-b">

        <div>

          <h2 className="text-xl font-bold">
            Notifications
          </h2>

          <p className="text-sm text-slate-500">
            {unreadCount} unread
          </p>

        </div>

        <Bell
          size={24}
          className="text-indigo-600"
        />

      </div>

      {/* Actions */}

      {notifications.length > 0 && (

        <div className="flex justify-between p-4 border-b bg-slate-50">

          <button
            onClick={handleReadAll}
            className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold flex items-center gap-2"
          >

            <CheckCheck size={18} />

            Mark All Read

          </button>

          <button
            onClick={handleDeleteAll}
            className="text-red-600 hover:text-red-800 text-sm font-semibold flex items-center gap-2"
          >

            <Trash2 size={18} />

            Clear All

          </button>

        </div>

      )}

      {/* Notifications */}

      <div className="max-h-[450px] overflow-y-auto">

        {sortedNotifications.length === 0 ? (

          <div className="p-10 text-center">

            <Bell
              size={42}
              className="mx-auto text-slate-300"
            />

            <p className="mt-4 text-slate-500">
              No notifications yet
            </p>

          </div>

        ) : (

          sortedNotifications.map((item) => (

            <div
              key={item._id}
              className={`border-b p-4 hover:bg-slate-50 transition ${
                !item.isRead
                  ? "bg-indigo-50"
                  : ""
              }`}
            >

              <div className="flex justify-between items-start">

                <div className="flex-1">

                  <div className="flex items-center gap-2">

                    {!item.isRead && (

                      <span className="w-2 h-2 rounded-full bg-indigo-600"></span>

                    )}

                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                  </div>

                  <p className="text-sm text-slate-500 mt-2">
                    {item.message}
                  </p>

                  <p className="text-xs text-slate-400 mt-3">
                    {getTimeAgo(
                      item.createdAt
                    )}
                  </p>

                </div>

                <div className="flex flex-col gap-2 ml-4">

                  {!item.isRead && (

                    <button
                      onClick={() =>
                        handleRead(item._id)
                      }
                      className="text-indigo-600 text-xs hover:underline"
                    >

                      Read

                    </button>

                  )}

                  <button
                    onClick={() =>
                      handleDelete(item._id)
                    }
                    className="text-red-600 text-xs hover:underline"
                  >

                    Delete

                  </button>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default NotificationDropdown;