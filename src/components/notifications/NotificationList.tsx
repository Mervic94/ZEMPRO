
import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface NotificationListProps {
  notifications: any[];
  onMarkAsRead: (id: string) => void;
}

const NotificationList: React.FC<NotificationListProps> = ({
  notifications,
  onMarkAsRead,
}) => {
  if (notifications.length === 0) {
    return (
      <div className="text-center p-4 text-gray-500">
        Aucune notification
      </div>
    );
  }

  return (
    <div className="max-h-96 overflow-y-auto space-y-2">
      <h3 className="font-semibold text-lg mb-2">Notifications</h3>
      {notifications.map((notification) => (
        <Card
          key={notification.id}
          className={`cursor-pointer transition-colors ${
            !notification.read_at ? 'bg-blue-50 border-blue-200' : ''
          }`}
          onClick={() => !notification.read_at && onMarkAsRead(notification.id)}
        >
          <CardContent className="p-3">
            <div className="flex justify-between items-start mb-1">
              <h4 className="font-medium text-sm">{notification.title}</h4>
              {!notification.read_at && (
                <Badge variant="secondary" className="text-xs">
                  Nouveau
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400">
                {formatDistanceToNow(new Date(notification.created_at), {
                  addSuffix: true,
                  locale: fr,
                })}
              </span>
              <Badge
                variant={
                  notification.type === 'error'
                    ? 'destructive'
                    : notification.type === 'warning'
                    ? 'default'
                    : 'secondary'
                }
                className="text-xs"
              >
                {notification.type}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default NotificationList;
