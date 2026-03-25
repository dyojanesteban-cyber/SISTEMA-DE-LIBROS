1. select * from prestamos;
2. select * from prestamos where estado = 'Activo';
3. select * from prestamos where estado = 'Vencido';
4. select count(*) from prestamos;
5. select * from prestamos order by fecha_solicitud;
6. select * from prestamos LIMIT 5;
7. insert into prestamos(usuario_id, libro_id, fecha_solicitud, estado) values (1,2, NOW(), 'Solicitud recibida');
8. insert into prestamos(usuario_id, libro_id, fecha_solicitud, estado) values (2, 3, NOW(), 'Activo'):
9. update prestamos set estado = 'Devuelto' where id = 2;
10. update prestamos set estado = 'Devuelto' where id = 2;
11. delete from prestamos where id = 3;
12. delete from prestamos where estado = 'Cancelado';
13. select * from prestamos where usuario_id = 1,
14. select * from prestamos where libro_id = 2,
15. select distinct estado from prestamos;
16. select * from prestamos where fecha_entrega < NOW();
17. select * from prestamos where fecha_entrega > NOW();
18. select count(*) from prestamos where estado = 'Activo';
19. select * from prestamos order by estado;
20. select * from prestamos where id > 5;